import type { Todo } from "../domain/todo";
import { db } from "../drizzle/client";
import { todosTable } from "../drizzle/schema";
import type { TodoDriver } from "./todoDriver";
import { and, asc, eq } from "drizzle-orm";

export class DrizzleDriver implements TodoDriver {
  async getTodos(userId: string): Promise<Todo[]> {
    const drizzleTodos = await db
      .select()
      .from(todosTable)
      .where(eq(todosTable.userId, userId))
      .orderBy(asc(todosTable.createdAt));
    const todos = drizzleTodos.map((todo) => ({
      id: todo.id,
      userId: todo.userId,
      title: todo.title,
      completed: todo.completed,
      createdAt: todo.createdAt.toISOString(),
    }));
    return todos;
  }

  async createTodo(userId: string, title: string): Promise<Todo> {
    const newTodo = {
      userId: userId,
      title: title,
      completed: false,
      createdAt: new Date(),
    };
    const created = await db.insert(todosTable).values(newTodo).returning();
    return {
      id: created[0].id,
      userId: created[0].userId,
      title: created[0].title,
      completed: created[0].completed,
      createdAt: created[0].createdAt.toISOString(),
    };
  }

  async updateTodo(
    id: number,
    userId: string,
    completed: boolean,
  ): Promise<Todo | null> {
    const updated = await db
      .update(todosTable)
      .set({
        completed: completed,
        updatedAt: new Date(),
      })
      .where(and(eq(todosTable.id, id), eq(todosTable.userId, userId)))
      .returning();

    const todo = updated[0];
    if (!todo) return null;
    return {
      id: todo.id,
      userId: todo.userId,
      title: todo.title,
      completed: todo.completed,
      createdAt: todo.createdAt.toISOString(),
    };
  }

  async deleteTodo(id: number, userId: string): Promise<Todo | null> {
    const deleted = await db
      .delete(todosTable)
      .where(and(eq(todosTable.id, id), eq(todosTable.userId, userId)))
      .returning();

    const todo = deleted[0];
    if (!todo) return null;
    return {
      id: todo.id,
      userId: todo.userId,
      title: todo.title,
      completed: todo.completed,
      createdAt: todo.createdAt.toISOString(),
    };
  }
}
