import { useState } from "react";
import { authClient } from "../lib/auth-client";

export const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const handleClick = async () => {
    await authClient.signIn.email({
      email,
      password,
      callbackURL: "/home",
    });
  };
  return (
    <>
      <h1>ログイン</h1>
      <label htmlFor="email">メールアドレス</label>
      <input
        id="email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <label htmlFor="password">パスワード</label>
      <input
        id="password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={handleClick}>ログイン</button>
      <a href="/signup">新規登録はこちら</a>
    </>
  );
};
