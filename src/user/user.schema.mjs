import { z } from "zod";

export const userSchema = z.object({
  username: z.string().min(3, "Username is required"),
  password: z.string(),
  email: z.string().email("Invalid email address"),
  role: z.string(),
});
