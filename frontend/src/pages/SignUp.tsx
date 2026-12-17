import { useState } from "react";
import { authClient } from "../lib/auth-client";

export const SignUp = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleClick = async () => {
    if (isSubmitting) return;

    setIsSubmitting(true);
    setError("");

    try {
      const { error } = await authClient.signUp.email({
        name,
        email,
        password,
        callbackURL: "/home",
      });

      if (error) {
        setError("新規登録に失敗しました。入力内容を確認してください。");
      }
    } catch {
      setError("通信に失敗しました。再度お試しください。");
    } finally {
      setIsSubmitting(false);
    }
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
      <button onClick={handleClick} disabled={isSubmitting}>
        {isSubmitting ? "登録中..." : "登録"}
      </button>
      {error && <p role="alert">{error}</p>}
      <a href="/login">ログインはこちら</a>
    </>
  );
};
