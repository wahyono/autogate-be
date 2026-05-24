import { findUserbyUsername } from "./auth.modal.mjs";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import ldap from "ldapjs";
import dotenv from "dotenv";

dotenv.config();

const generateToken = (user) => {
  return jwt.sign(
    {
      username: user.username,
      email: user.email,
      userID: user.id,
      roleID: user.role.id,
      allowPath: user.role.RolePermission.map((rp) => rp.menu.url),
    },
    process.env.JWT_SECRET,
    { expiresIn: "25h" }
  );
};

const ldapLogin = (user, password) => {
  return new Promise((resolve, reject) => {
    const client = ldap.createClient({
      url: `${process.env.LDAP_SERVER}`,
    });

    client.bind(user.email, password, (err) => {
      if (err) {
        reject({
          message: `Failed to connect to the LDAP server: ${err.message}`,
          status: 500,
        });
      } else {
        resolve(generateToken(user));
      }
    });
  });
};

const localLogin = async (user, password) => {
  const isPasswordMatch = await bcrypt.compare(password, user.password);
  if (!isPasswordMatch) {
    throw { status: 401, message: "Invalid credentials" };
  }
  return generateToken(user);
};

export async function login(username, password) {
  try {
    let user = await findUserbyUsername(username);
    let data = {
      username: user.username,
      email: user.email,
      role: user.role.name,
      allowPath: user.role.RolePermission.map((rp) => rp.menu.url),
    };
    if (!user) {
      return { message: "User not found", status: 404 };
    }
    if (!user.is_active) {
      return { message: "User is inactive", status: 401 };
    }

    let token;
    if (user.is_ldap) {
      token = await ldapLogin(user, password);
      return {
        data,
        token,
        status: 200,
        message: "Login successful",
      };
    } else {
      token = await localLogin(user, password);
      return {
        data,
        token,
        status: 200,
        message: "Login successful",
      };
    }
  } catch (err) {
    return {
      message: err.message || "An error occurred",
      status: err.status || 500,
    };
  }
}
