import { describe, expect, test, vi } from "vitest";
import { Hono } from "hono";
import { createTodoRoutes } from "../routes/todoRoutes";
import type { TodoUseCase } from "../usecase/todoUsecase";
import type { Env } from "../middleware/session";

const userId = "test-user-1";

const todo = {
  id: 1,
  userId,
  title: "Read",
  completed: false,
  createdAt: "2026-10-05T00:00:00.000Z",
};

const createRouter = () => {
  const todoUseCase = {
    getTodos: vi.fn().mockResolvedValue([todo]),
    createTodo: vi.fn().mockResolvedValue(todo),
    updateTodo: vi.fn().mockResolvedValue(todo),
    deleteTodo: vi.fn().mockResolvedValue(todo),
  } as unknown as TodoUseCase;

  const router = new Hono<Env>();
  router.use("*", async (c, next) => {
    c.set("user", {
      id: userId,
      name: "Test User",
      email: "test@example.com",
      emailVerified: false,
      image: null,
      createdAt: new Date("2026-10-05T00:00:00.000Z"),
      updatedAt: new Date("2026-10-05T00:00:00.000Z"),
    });
    await next();
  });
  router.route("/", createTodoRoutes(todoUseCase));

  return { router, todoUseCase };
};

describe("todo routes input validation", () => {
  test("rejects an empty title", async () => {
    const { router, todoUseCase } = createRouter();
    const response = await router.request("/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: "   " }),
    });

    expect(response.status).toBe(400);
    expect(todoUseCase.createTodo).not.toHaveBeenCalled();
  });

  test("trims a valid title before creating the todo", async () => {
    const { router, todoUseCase } = createRouter();
    const response = await router.request("/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: "  Read  " }),
    });

    expect(response.status).toBe(201);
    expect(todoUseCase.createTodo).toHaveBeenCalledWith("test-user-1", "Read");
  });

  test("rejects a non-numeric todo id", async () => {
    const { router, todoUseCase } = createRouter();
    const response = await router.request("/not-a-number", {
      method: "DELETE",
    });

    expect(response.status).toBe(400);
    expect(todoUseCase.deleteTodo).not.toHaveBeenCalled();
  });

  test("rejects a non-boolean completed value", async () => {
    const { router, todoUseCase } = createRouter();
    const response = await router.request("/1", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: "true" }),
    });

    expect(response.status).toBe(400);
    expect(todoUseCase.updateTodo).not.toHaveBeenCalled();
  });
});
