import { z } from "zod";
import { insertMessageSchema } from "./schema";

export const api = {
    contact: {
        submit: {
            path: "/api/contact",
            method: "POST",
            input: insertMessageSchema,
            responses: {
                201: z.object({
                    id: z.number().optional(),
                    name: z.string(),
                    email: z.string(),
                    message: z.string(),
                    createdAt: z.string().optional()
                }),
                400: z.object({ message: z.string() })
            }
        }
    }
};

export type { InsertMessage } from "./schema";
