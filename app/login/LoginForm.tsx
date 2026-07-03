"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const router = useRouter();
  const searchParams = useSearchParams();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();
    if (!res.ok) {
      setMessage(data.error || "Erro ao fazer login");
      return;
    }

    router.push(searchParams.get("next") || "/dashboard");
  }

  return (
    <div style={{ maxWidth: "28rem", margin: "0 auto", padding: "2rem 1rem" }}>
      <div style={{ background: "white", borderRadius: "1rem", padding: "2rem", boxShadow: "0 10px 25px rgba(0,0,0,0.1)" }}>
        <h1 style={{ fontSize: "1.8rem", fontWeight: 700, marginBottom: "0.5rem" }}>Entrar</h1>
        <p style={{ color: "#6b7280", marginBottom: "1.5rem" }}>Acesse sua conta para gerenciar seus cards Pokémon.</p>
        <form onSubmit={handleSubmit} style={{ display: "grid", gap: "1rem" }}>
          <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="E-mail" type="email" required style={{ padding: "0.8rem", border: "1px solid #d1d5db", borderRadius: "0.6rem" }} />
          <input value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Senha" type="password" required style={{ padding: "0.8rem", border: "1px solid #d1d5db", borderRadius: "0.6rem" }} />
          <button type="submit" style={{ padding: "0.8rem", background: "#dc2626", color: "white", borderRadius: "0.6rem", border: "none", cursor: "pointer" }}>Entrar</button>
        </form>
        {message ? <p style={{ marginTop: "1rem", color: "#b91c1c" }}>{message}</p> : null}
        <p style={{ marginTop: "1rem" }}>
          Não tem conta? <Link href="/register" style={{ color: "#2563eb" }}>Cadastre-se</Link>
        </p>
      </div>
    </div>
  );
}
