import type { Todo } from "../../domain/todo";

export interface TodoPort {
  getTodos(userId: string): Promise<Todo[]>;
  createTodo(userId: string, title: string): Promise<Todo>;
  updateTodo(
    id: number,
    userId: string,
    completed: boolean,
  ): Promise<Todo | null>;
  deleteTodo(id: number, userId: string): Promise<Todo | null>;
}
