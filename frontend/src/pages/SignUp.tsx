import { useState } from "react";
import { authClient } from "../lib/auth-client";

export const SignUp = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const handleClick = async () => {
    await authClient.signUp.email({
      email,
      password,
      name,
      callbackURL: "/home",
    });
  };
  return (
    <>
      <h1>新規登録</h1>
      <label htmlFor="name">名前</label>
      <input
        id="name"
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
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
      <button onClick={handleClick}>登録</button>
      <a href="/login">ログインはこちら</a>
    </>
  );
};
