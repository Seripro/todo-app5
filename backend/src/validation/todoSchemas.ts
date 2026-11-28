import { z } from "zod";

export const todoIdParamSchema = z.object({
  id: z.coerce.number().int().positive("Invalid todo id"),
});

export const createTodoSchema = z.object({
  title: z.string().trim().min(1, "Title is required"),
});

export const updateTodoSchema = z.object({
  completed: z.boolean("Completed must be a boolean"),
});

export type TodoIdParams = z.infer<typeof todoIdParamSchema>;
export type CreateTodoInput = z.infer<typeof createTodoSchema>;
export type UpdateTodoInput = z.infer<typeof updateTodoSchema>;
