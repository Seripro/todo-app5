import type { Todo } from "../../domain/todo";

export interface TodoPort {
  getTodos(userId: string): Promise<Todo[]>;
  createTodo(userId: string, title: string): Promise<Todo>;
  updateTodo(id: number, completed: boolean): Promise<Todo | null>;
  deleteTodo(id: number): Promise<Todo | null>;
}
