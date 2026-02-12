import { z } from "zod";

export const insertMessageSchema = z.object({
    name: z.string().min(1, "Name is required"),
    email: z.string().email("Invalid email"),
    message: z.string().min(1, "Message is required")
});

export type InsertMessage = z.infer<typeof insertMessageSchema>;

export const messages = {
    id: "id",
    name: "name",
    email: "email",
    message: "message",
    createdAt: "createdAt"
};
