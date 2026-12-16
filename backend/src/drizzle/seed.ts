import { auth } from "../lib/auth";
import { db } from "./client";
import { todosTable } from "./schema";

const { user } = await auth.api.signUpEmail({
  body: {
    name: "開発ユーザー",
    email: "dev@example.com",
    password: "dev-password-123",
  },
});

for (const title of ["勉強", "掃除", "買い物"]) {
  await db.insert(todosTable).values({
    userId: user.id,
    title,
    completed: false,
    createdAt: new Date(),
    updatedAt: null,
  });
}
