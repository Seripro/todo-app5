import type { Todo } from "../domain/todo";
import type { TodoPort } from "./port/todoPort";

export class TodoUseCase {
  constructor(private readonly todoPort: TodoPort) {}

  async getTodos(userId: string): Promise<Todo[]> {
    const todos = await this.todoPort.getTodos(userId);

    return todos.map((todo) => ({
      id: todo.id,
      userId: todo.userId,
      title: todo.title,
      completed: todo.completed,
      createdAt: todo.createdAt,
    }));
  }

  async createTodo(userId: string, title: string): Promise<Todo> {
    const todo = await this.todoPort.createTodo(userId, title);
    return todo;
  }

  async updateTodo(
    id: number,
    userId: string,
    completed: boolean,
  ): Promise<Todo | null> {
    const todo = await this.todoPort.updateTodo(id, userId, completed);
    return todo;
  }

  async deleteTodo(id: number, userId: string): Promise<Todo | null> {
    const todo = await this.todoPort.deleteTodo(id, userId);
    return todo;
  }
}
