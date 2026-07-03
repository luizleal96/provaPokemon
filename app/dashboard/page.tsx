"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface CardItem {
  id: string;
  name: string;
  type: string;
  hp: number;
  attack: string;
  description: string;
  imageUrl: string;
  rarity: string;
  createdAt: string;
}

export default function DashboardPage() {
  const [cards, setCards] = useState<CardItem[]>([]);
  const [name, setName] = useState("");
  const [form, setForm] = useState({
    id: "",
    name: "",
    type: "",
    hp: "",
    attack: "",
    description: "",
    imageUrl: "",
    rarity: "",
  });
  const router = useRouter();

  async function loadCards() {
    const res = await fetch("/api/cards");
    if (res.status === 401) {
      router.push("/login");
      return;
    }
    const data = await res.json();
    setCards(data);
  }

  useEffect(() => {
    loadCards();
  }, []);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    const method = form.id ? "PUT" : "POST";
    const url = form.id ? `/api/cards/${form.id}` : "/api/cards";
    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (res.ok) {
      setForm({ id: "", name: "", type: "", hp: "", attack: "", description: "", imageUrl: "", rarity: "" });
      loadCards();
    }
  }

  async function handleDelete(id: string) {
    await fetch(`/api/cards/${id}`, { method: "DELETE" });
    loadCards();
  }

  function startEdit(card: CardItem) {
    setForm({
      id: card.id,
      name: card.name,
      type: card.type,
      hp: String(card.hp),
      attack: card.attack,
      description: card.description,
      imageUrl: card.imageUrl,
      rarity: card.rarity,
    });
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
  }

  const filteredCards = cards.filter((card) => card.name.toLowerCase().includes(name.toLowerCase()));

  return (
    <div style={{ display: "grid", gap: "1.5rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
        <div>
          <h1 style={{ fontSize: "1.8rem", fontWeight: 700 }}>Dashboard de Cards</h1>
          <p style={{ color: "#6b7280" }}>Gerencie seus cards Pokémon de forma simples.</p>
        </div>
        <button onClick={handleLogout} style={{ padding: "0.7rem 1rem", border: "none", borderRadius: "0.6rem", background: "#111827", color: "white", cursor: "pointer" }}>Sair</button>
      </div>

      <div style={{ background: "white", borderRadius: "1rem", padding: "1.5rem", boxShadow: "0 10px 25px rgba(0,0,0,0.1)" }}>
        <h2 style={{ fontSize: "1.2rem", fontWeight: 700, marginBottom: "1rem" }}>{form.id ? "Editar card" : "Criar card"}</h2>
        <form onSubmit={handleSave} style={{ display: "grid", gap: "0.8rem" }}>
          <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Nome do Pokémon" required style={{ padding: "0.8rem", border: "1px solid #d1d5db", borderRadius: "0.6rem" }} />
          <input value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} placeholder="Tipo" required style={{ padding: "0.8rem", border: "1px solid #d1d5db", borderRadius: "0.6rem" }} />
          <input value={form.hp} onChange={(e) => setForm({ ...form, hp: e.target.value })} placeholder="HP" type="number" required style={{ padding: "0.8rem", border: "1px solid #d1d5db", borderRadius: "0.6rem" }} />
          <input value={form.attack} onChange={(e) => setForm({ ...form, attack: e.target.value })} placeholder="Ataque principal" required style={{ padding: "0.8rem", border: "1px solid #d1d5db", borderRadius: "0.6rem" }} />
          <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Descrição" required style={{ padding: "0.8rem", border: "1px solid #d1d5db", borderRadius: "0.6rem", minHeight: "90px" }} />
          <input value={form.imageUrl} onChange={(e) => setForm({ ...form, imageUrl: e.target.value })} placeholder="URL da imagem" required style={{ padding: "0.8rem", border: "1px solid #d1d5db", borderRadius: "0.6rem" }} />
          <input value={form.rarity} onChange={(e) => setForm({ ...form, rarity: e.target.value })} placeholder="Raridade" required style={{ padding: "0.8rem", border: "1px solid #d1d5db", borderRadius: "0.6rem" }} />
          <button type="submit" style={{ padding: "0.8rem", background: "#dc2626", color: "white", borderRadius: "0.6rem", border: "none", cursor: "pointer" }}>{form.id ? "Salvar alterações" : "Criar card"}</button>
        </form>
      </div>

      <div style={{ background: "white", borderRadius: "1rem", padding: "1.5rem", boxShadow: "0 10px 25px rgba(0,0,0,0.1)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem", gap: "1rem", flexWrap: "wrap" }}>
          <h2 style={{ fontSize: "1.2rem", fontWeight: 700 }}>Meus cards</h2>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Buscar por nome" style={{ padding: "0.7rem", border: "1px solid #d1d5db", borderRadius: "0.6rem", minWidth: "220px" }} />
        </div>
        <div style={{ display: "grid", gap: "1rem" }}>
          {filteredCards.map((card) => (
            <div key={card.id} style={{ border: "1px solid #e5e7eb", borderRadius: "0.8rem", padding: "1rem", display: "grid", gap: "0.5rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
                <div>
                  <h3 style={{ fontWeight: 700 }}>{card.name}</h3>
                  <p style={{ color: "#6b7280" }}>{card.type} • HP {card.hp} • {card.rarity}</p>
                </div>
                <div style={{ display: "flex", gap: "0.5rem" }}>
                  <button onClick={() => startEdit(card)} style={{ padding: "0.6rem 0.8rem", background: "#2563eb", color: "white", border: "none", borderRadius: "0.5rem", cursor: "pointer" }}>Editar</button>
                  <button onClick={() => handleDelete(card.id)} style={{ padding: "0.6rem 0.8rem", background: "#b91c1c", color: "white", border: "none", borderRadius: "0.5rem", cursor: "pointer" }}>Excluir</button>
                </div>
              </div>
              <p style={{ color: "#374151" }}>{card.description}</p>
              <p style={{ color: "#6b7280" }}>Ataque principal: {card.attack}</p>
              {card.imageUrl ? <img src={card.imageUrl} alt={card.name} style={{ width: "120px", height: "120px", objectFit: "contain" }} /> : null}
            </div>
          ))}
        </div>
      </div>

      <Link href="/" style={{ color: "#2563eb" }}>← Voltar para o catálogo</Link>
    </div>
  );
}
