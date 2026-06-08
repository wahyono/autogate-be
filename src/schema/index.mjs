import { z } from "zod";

export const loginSchema = z.object({
  username: z
    .string()
    .min(3, "Username is required")
    .max(20, "maximum 30 character"),
  password: z
    .string()
    .min(3, "minimum 3 character")
    .max(20, "maximum 30 character"),
});
export const userSchema = z.object({
  username: z
    .string()
    .min(3, "Username is required")
    .max(20, "maximum 20 character"),
  password: z.string().optional(),
  email: z
    .string()
    .email("Invalid email address")
    .max(50, "maximum 50 character"),
  id_role: z.string(),
});
export const roleSchema = z.object({
  name: z
    .string()
    .min(3, "minimum 3 character")
    .max(10, "maximum 10 character"),
});
export const menuSchema = z.object({
  name: z
    .string()
    .min(3, "minimum 3 character")
    .max(10, "maximum 10 character"),
  url: z.string().min(3, "minimum 3 character").max(10, "maximum 10 character"),
});
export const stationSchema = z.object({
  name: z
    .string()
    .min(3, "minimum 3 character")
    .max(20, "maximum 20 character"),
  address: z.string().min(3, "minimum 3 character").optional(),
  ip_cctv: z.string().optional(),
  url_cctv: z.string().optional(),
});

export const cctvSchema = z.object({
  name: z
    .string()
    .min(3, "minimum 3 character")
    .max(10, "maximum 10 character"),
  url: z
    .string()
    .min(3, "minimum 3 character")
    .max(30, "maximum 30 character")
    .optional(),
});

export const violationSchema = z.object({
  
  image: z.string().min(1, "minimum 1 character"),
  
});
