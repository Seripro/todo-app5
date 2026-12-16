import type { Todo } from "../domain/todo";
import type { TodoDriver } from "../driver/todoDriver";
import type { TodoPort } from "../usecase/port/todoPort";

export class TodoGateway implements TodoPort {
  constructor(private readonly driver: TodoDriver) {}

  async getTodos(userId: string): Promise<Todo[]> {
    const todos = await this.driver.getTodos(userId);
    return todos.map((todo) => ({
      id: todo.id,
      userId: todo.userId,
      title: todo.title,
      completed: todo.completed,
      createdAt: todo.createdAt,
    }));
  }

  async createTodo(userId: string, title: string): Promise<Todo> {
    const todo = await this.driver.createTodo(userId, title);
    return todo;
  }

  async updateTodo(
    id: number,
    userId: string,
    completed: boolean,
  ): Promise<Todo | null> {
    const todo = await this.driver.updateTodo(id, userId, completed);
    return todo;
  }

  async deleteTodo(id: number, userId: string): Promise<Todo | null> {
    const todo = await this.driver.deleteTodo(id, userId);
    return todo;
  }
}
