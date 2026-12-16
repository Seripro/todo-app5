import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { createTodoHandlers } from "../handlers/todoHandlers";
import { TodoUseCase } from "../usecase/todoUsecase";
import type { Env } from "../middleware/session";
import {
  createTodoSchema,
  todoIdParamSchema,
  updateTodoSchema,
} from "../validation/todoSchemas";

export const createTodoRoutes = (todoUseCase: TodoUseCase) => {
  const router = new Hono<Env>();
  const handlers = createTodoHandlers(todoUseCase);
  router.get("/", handlers.getTodos);
  router.post(
    "/",
    zValidator("json", createTodoSchema, (result, c) => {
      if (!result.success) {
        return c.json(
          { error: { message: result.error.issues[0].message } },
          400,
        );
      }
    }),
    (c) => handlers.createTodo(c, c.req.valid("json")),
  );
  router.patch(
    "/:id",
    zValidator("param", todoIdParamSchema, (result, c) => {
      if (!result.success) {
        return c.json(
          { error: { message: result.error.issues[0].message } },
          400,
        );
      }
    }),
    zValidator("json", updateTodoSchema, (result, c) => {
      if (!result.success) {
        return c.json(
          { error: { message: result.error.issues[0].message } },
          400,
        );
      }
    }),
    (c) => handlers.updateTodo(c, c.req.valid("param"), c.req.valid("json")),
  );
  router.delete(
    "/:id",
    zValidator("param", todoIdParamSchema, (result, c) => {
      if (!result.success) {
        return c.json(
          { error: { message: result.error.issues[0].message } },
          400,
        );
      }
    }),
    (c) => handlers.deleteTodo(c, c.req.valid("param")),
  );
  return router;
};
