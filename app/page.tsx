"use client";

import { useEffect, useState } from "react";
import { categories, games, Game } from "../lib/games";

export default function Home() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Todos");
  const [menu, setMenu] = useState(false);
  const [onlyFav, setOnlyFav] = useState(false);
  const [favs, setFavs] = useState<number[]>([]);
  const [selected, setSelected] = useState<Game | null>(null);

  useEffect(() => {
    try {
      setFavs(JSON.parse(localStorage.getItem("favs") || "[]"));
    } catch {}
  }, []);

  function toggleFav(id: number) {
    const next = favs.includes(id) ? favs.filter((f) => f !== id) : [...favs, id];
    setFavs(next);
    try {
      localStorage.setItem("favs", JSON.stringify(next));
    } catch {}
  }

  function go(favorites: boolean) {
    setOnlyFav(favorites);
    setCategory("Todos");
    setQuery("");
    setMenu(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const filtering = query !== "" || category !== "Todos" || onlyFav;
  const results = games.filter(
    (g) =>
      (category === "Todos" || g.category === category) &&
      (!onlyFav || favs.includes(g.id)) &&
      g.name.toLowerCase().includes(query.trim().toLowerCase())
  );
  const popular = [...games].sort((a, b) => b.players - a.players).slice(0, 6);

  const card = (g: Game, big = false) => (
    <button key={g.id} className={big ? "card big" : "card"} onClick={() => setSelected(g)}>
      <span className="cover" style={{ background: g.color }}>{g.icon}</span>
      <strong>{g.name}</strong>
      <small>{g.category}, {g.players} mil jogadores</small>
    </button>
  );

  return (
    <>
      <header>
        <button className="menu-btn" aria-label="Abrir menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>☰</button>
        <button className="logo" onClick={() => go(false)}>▶ PlayWorld</button>
        <nav className={menu ? "open" : ""}>
          <button onClick={() => go(false)}>Início</button>
          <button onClick={() => go(true)}>Favoritos ({favs.length})</button>
        </nav>
        <input type="search" placeholder="Buscar jogos" aria-label="Buscar jogos" value={query} onChange={(e) => setQuery(e.target.value)} />
      </header>

      <main>
        <div className="chips">
          {categories.map((c) => (
            <button key={c} aria-pressed={c === category} onClick={() => setCategory(c)}>{c}</button>
          ))}
        </div>

        {filtering ? (
          <section>
            <h2>{onlyFav ? "Seus favoritos" : "Resultados"}</h2>
            {results.length ? (
              <div className="grid">{results.map((g) => card(g))}</div>
            ) : (
              <p>Nenhum jogo aqui. Tente outra busca ou categoria.</p>
            )}
          </section>
        ) : (
          <>
            <section>
              <h1>Jogos em destaque</h1>
              <div className="row">{games.filter((g) => g.featured).map((g) => card(g, true))}</div>
            </section>
            <section>
              <h2>Populares agora</h2>
              <div className="grid">{popular.map((g) => card(g))}</div>
            </section>
          </>
        )}
      </main>

      {selected && (
        <div className="overlay" onClick={() => setSelected(null)}>
          <div className="modal" role="dialog" aria-modal="true" aria-label={selected.name} onClick={(e) => e.stopPropagation()}>
            <span className="cover" style={{ background: selected.color }}>{selected.icon}</span>
            <h2>{selected.name}</h2>
            <p>{selected.text}</p>
            <button className="primary" onClick={() => toggleFav(selected.id)}>
              {favs.includes(selected.id) ? "Remover dos favoritos" : "Adicionar aos favoritos"}
            </button>
            <button onClick={() => setSelected(null)}>Fechar</button>
          </div>
        </div>
      )}
    </>
  );
}
