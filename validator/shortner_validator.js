import z from "zod";

export const ShortnerSchema = z.object({
    URL : z
    .string()
    .trim()
    .url()
    .max(1024, {message : "URL can not be more than 1024 characters!!"}),
    
    ShortCode : z
    .string()
    .trim()
    .min(2, {message : "Shortcode can not be less than 2 characters!!"})
    .max(50, {message : "Shortcode can not be more than 50 characters!!"})
});