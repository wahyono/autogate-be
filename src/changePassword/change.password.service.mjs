import {
  changePassword,
  findUserByIdForNewPassword,
} from "./change.password.modal.mjs";

import bcrypt from "bcryptjs";
export async function changePasswordService(id, data) {
  console.log(id);
  try {
    const userByID = await findUserByIdForNewPassword(id);
    if (!userByID) {
      return { message: "User not found", status: 404 };
    }

    // Bandingkan password lama
    const isOldPasswordCorrect = await bcrypt.compare(
      data.oldPassword,
      userByID.password
    );
    if (!isOldPasswordCorrect) {
      return { message: "Old password is incorrect", status: 401 };
    }

    // Hash password baru
    const hashedPassword = await bcrypt.hash(data.newPassword, 10);

    // Update password user
    const updatedUser = await changePassword(id, { password: hashedPassword });
    if (!updatedUser) {
      return { message: "Failed to update password", status: 500 };
    }

    return {
      message: "Password updated successfully",
      status: 200,
      data: updatedUser,
    };
  } catch (error) {
    console.error("Error changing password:", error);
    return { message: "Internal server error", status: 500 };
  }
}
