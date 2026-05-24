import bcyrpt from "bcryptjs";
import {
  findAllUser,
  findUserbyId,
  createUser,
  updateUser,
  findUserValidation,
  patchUser,
  findUserbyUsername,
} from "./user.modal.mjs";

export async function createUserService(data) {
  const userValidation = await findUserValidation(data.username, data.email);
  console.log(userValidation.length);
  if (userValidation.length > 0) {
    return { message: "User already exists", status: 409 };
  } else if (userValidation.length === 0) {
    const hashedPassword = await bcyrpt.hash(data.password, 10);
    const createdUser = await createUser({ ...data, password: hashedPassword });
    if (!createdUser) {
      return { message: "User not created", status: 500 };
    }
    return {
      message: "User created successfully",
      status: 201,
      data: createdUser,
    };
  }
}

export async function updateUserService(id, data) {
  let updatedData = { ...data };

  if (data.password) {
    updatedData.password = await bcyrpt.hash(data.password, 10);
  } else {
    delete updatedData.password;
  }
  const updatedUser = await updateUser(id, updatedData);
  console.log(updatedUser);
  if (!updatedUser) {
    return { message: "User not updated", status: 404 };
  }
  return { message: "User updated successfully", status: 200 };
}

export async function findAllUserService() {
  const users = await findAllUser();
  if (!users || users.length === 0) {
    return { message: "User not found", status: 404 };
  }
  return { message: "User found", status: 200, data: users };
}

export async function findUserbyIdService(id) {
  const user = await findUserbyId(id);
  if (!user) {
    return { message: "User not found", status: 404 };
  }
  return { message: "User found", status: 200, data: user };
}

export async function patchUserService(id, data) {
  const user = await patchUser(id, data);
  if (!user) {
    return { message: "User not found", status: 404 };
  }
  return { message: "User found", status: 200, data: user };
}

export async function findUserbyUsernameService(username) {
  const user = await findUserbyUsername(username);
  if (!user) {
    return { message: "User not found", status: 404 };
  }
  return { message: "User found", status: 200, data: user };
}
