import type { Context } from "hono";
import type { TodoUseCase } from "../usecase/todoUsecase";
import type {
  CreateTodoInput,
  TodoIdParams,
  UpdateTodoInput,
} from "../validation/todoSchemas";
import type { Env } from "../middleware/session";

export const createTodoHandlers = (todoUseCase: TodoUseCase) => {
  return {
    getTodos: async (c: Context<Env>) => {
      try {
        const user = c.get("user");
        const todos = await todoUseCase.getTodos(user.id);
        return c.json(todos);
      } catch {
        return c.json({ error: { message: "Failed to fetch todos" } }, 500);
      }
    },
    createTodo: async (c: Context<Env>, { title }: CreateTodoInput) => {
      try {
        const user = c.get("user");
        const created = await todoUseCase.createTodo(user.id, title);
        return c.json(created, 201);
      } catch {
        return c.json({ error: { message: "Failed to add todo" } }, 500);
      }
    },
    updateTodo: async (
      c: Context<Env>,
      { id }: TodoIdParams,
      { completed }: UpdateTodoInput,
    ) => {
      try {
        const user = c.get("user");
        const updated = await todoUseCase.updateTodo(id, user.id, completed);
        if (updated) {
          return c.json(updated, 200);
        } else {
          return c.json({ error: { message: "Todo not found" } }, 404);
        }
      } catch {
        return c.json({ error: { message: "Failed to update todo" } }, 500);
      }
    },
    deleteTodo: async (c: Context<Env>, { id }: TodoIdParams) => {
      try {
        const user = c.get("user");
        const deleted = await todoUseCase.deleteTodo(id, user.id);
        if (deleted) {
          return c.body(null, 204);
        } else {
          return c.json({ error: { message: "Todo not found" } }, 404);
        }
      } catch {
        return c.json({ error: { message: "Failed to delete todo" } }, 500);
      }
    },
  };
};
