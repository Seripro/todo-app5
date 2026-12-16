import { describe, expect, test, vi } from "vitest";
import type { TodoPort } from "../usecase/port/todoPort";
import { TodoUseCase } from "../usecase/todoUsecase";

const userId = "test-user-1";

const mockDataForGet = [
  {
    id: 1,
    userId,
    title: "勉強",
    completed: false,
    createdAt: "2026-10-05",
  },
  {
    id: 2,
    userId,
    title: "洗濯",
    completed: false,
    createdAt: "2026-10-05",
  },
];

const mockPort: TodoPort = {
  getTodos: async () => {
    return mockDataForGet;
  },
  createTodo: async (userId: string, title: string) => ({
    id: 3,
    userId,
    title: title,
    completed: false,
    createdAt: "2026-10-05",
  }),
  updateTodo: async (id: number, userId: string, completed: boolean) => ({
    id: id,
    userId,
    title: "掃除",
    completed: completed,
    createdAt: "2026-10-05",
  }),
  deleteTodo: async (id: number, userId: string) => ({
    id: id,
    userId,
    title: "読書",
    completed: false,
    createdAt: "2026-10-05",
  }),
};

describe("getTodos", () => {
  test("todoが配列で取得できる", async () => {
    const useCase = new TodoUseCase(mockPort);
    const todos = await useCase.getTodos(userId);
    expect(todos).toEqual(mockDataForGet);
  });
});
describe("createTodo", () => {
  test("作成したtodoが返ってくる", async () => {
    const title = "勉強";
    const mockDataForCreate = {
      id: 3,
      userId,
      title: title,
      completed: false,
      createdAt: "2026-10-05",
    };
    const useCase = new TodoUseCase(mockPort);
    const created = await useCase.createTodo(userId, title);
    expect(created).toEqual(mockDataForCreate);
  });
});
describe("updateTodo", () => {
  test("更新したtodoが返ってくる", async () => {
    const id = 1;
    const completed = true;
    const mockDataForUpdate = {
      id: id,
      userId,
      title: "掃除",
      completed: completed,
      createdAt: "2026-10-05",
    };
    const useCase = new TodoUseCase(mockPort);
    const updated = await useCase.updateTodo(id, userId, completed);
    expect(updated).toStrictEqual(mockDataForUpdate);
  });
  test("更新するデータがない場合、nullが返ってくる", async () => {
    const id = 1;
    const completed = true;
    const updateTodo = vi.fn().mockResolvedValue(null);
    const useCase = new TodoUseCase({
      ...mockPort,
      updateTodo,
    });
    const updated = await useCase.updateTodo(id, userId, completed);
    expect(updated).toBeNull();
  });
});
describe("deleteTodo", () => {
  test("削除したtodoが返ってくる", async () => {
    const id = 1;
    const mockDataForDelete = {
      id: id,
      userId,
      title: "読書",
      completed: false,
      createdAt: "2026-10-05",
    };
    const useCase = new TodoUseCase(mockPort);
    const deleted = await useCase.deleteTodo(id, userId);
    expect(deleted).toStrictEqual(mockDataForDelete);
  });
  test("削除するデータがない場合、nullが返ってくる", async () => {
    const id = 1;
    const deleteTodo = vi.fn().mockResolvedValue(null);
    const useCase = new TodoUseCase({ ...mockPort, deleteTodo });
    const deleted = await useCase.deleteTodo(id, userId);
    expect(deleted).toBeNull();
  });
});
