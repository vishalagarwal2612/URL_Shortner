import z from "zod";

export const UserRegisterSchema = z.object({
    email : z
    .string()
    .trim()
    .email({message : "Please enter a valid email address!!"})
    .max(100, {message : "Email can not be more than 100 characters!!"}),

    password : z
    .string()
    .trim()
    .min(3, {message : "Password can not be less than 3 characters"})
    .max(100, {message : "Password can not be more than 100 characters"})
});

