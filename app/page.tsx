"use client";

import { useEffect, useState } from "react";
import AccountMenu from "../components/AccountMenu";
import GameCover from "../components/GameCover";
import { categories, games, type Game } from "../lib/games";

export default function Home() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Todos");
  const [menu, setMenu] = useState(false);
  const [onlyFav, setOnlyFav] = useState(false);
  const [favs, setFavs] = useState<number[]>([]);
  const [selected, setSelected] = useState<Game | null>(null);
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    try {
      setFavs(JSON.parse(localStorage.getItem("favs") || "[]"));
    } catch {}
  }, []);

  useEffect(() => {
    if (!selected) return;
    const close = (e: KeyboardEvent) => e.key === "Escape" && setSelected(null);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", close);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", close);
    };
  }, [selected]);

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

  const featured = games.filter((g) => g.featured);
  const hero = featured[slide] ?? featured[0];
  const popular = [...games].sort((a, b) => b.players - a.players).slice(0, 6);

  const card = (g: Game) => (
    <button key={g.id} className="card" onClick={() => setSelected(g)}>
      <span className="cover">
        <GameCover id={g.id} color={g.color} />
      </span>
      <span className="info">
        <strong>{g.name}</strong>
        <small>{g.category}</small>
        <small>{g.players} mil jogadores (exemplo)</small>
      </span>
    </button>
  );

  return (
    <>
      <header>
        <div className="bar">
          <button className="menu-btn" aria-label="Abrir menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>☰</button>
          <button className="logo" onClick={() => go(false)}>Play<b>World</b></button>
          <nav className={menu ? "open" : ""}>
            <button className={onlyFav ? "" : "active"} onClick={() => go(false)}>Início</button>
            <button className={onlyFav ? "active" : ""} onClick={() => go(true)}>Favoritos ({favs.length})</button>
          </nav>
          <input type="search" placeholder="Buscar jogos" aria-label="Buscar jogos" value={query} onChange={(e) => setQuery(e.target.value)} />
          <AccountMenu />
        </div>
      </header>

      <main>
        {!filtering && hero && (
          <section aria-label="Jogos em destaque">
            <div className="hero">
              <GameCover id={hero.id} color={hero.color} />
              <div className="hero-text">
                <h1>{hero.name}</h1>
                <p>{hero.text}</p>
                <button className="primary" onClick={() => setSelected(hero)}>Ver detalhes</button>
              </div>
            </div>
            <div className="thumbs">
              {featured.map((g, i) => (
                <button key={g.id} aria-pressed={i === slide} onClick={() => setSlide(i)}>{g.name}</button>
              ))}
            </div>
          </section>
        )}

        <section>
          <h2>Categorias</h2>
          <div className="chips">
            {categories.map((c) => (
              <button key={c} aria-pressed={c === category} onClick={() => setCategory(c)}>{c}</button>
            ))}
          </div>
        </section>

        <section>
          <h2>{filtering ? (onlyFav ? "Seus favoritos" : "Resultados") : "Populares agora"}</h2>
          {filtering && !results.length ? (
            <p>Nenhum jogo aqui. Tente outra busca ou categoria.</p>
          ) : (
            <div className="grid">{(filtering ? results : popular).map(card)}</div>
          )}
        </section>
      </main>

      <footer>PlayWorld. Os jogos exibidos são itens de demonstração.</footer>

      {selected && (
        <div className="overlay" onClick={() => setSelected(null)}>
          <div className="modal" role="dialog" aria-modal="true" aria-label={selected.name} onClick={(e) => e.stopPropagation()}>
            <div className="modal-cover">
              <GameCover id={selected.id} color={selected.color} />
            </div>
            <div className="modal-body">
              <h2>{selected.name}</h2>
              <p>{selected.text}</p>
              <dl>
                <div><dt>Categoria</dt><dd>{selected.category}</dd></div>
                <div><dt>Jogadores (exemplo)</dt><dd>{selected.players} mil</dd></div>
              </dl>
              <p className="note">Item de demonstração, ainda não jogável.</p>
              <button className="primary" onClick={() => toggleFav(selected.id)}>
                {favs.includes(selected.id) ? "Remover dos favoritos" : "Adicionar aos favoritos"}
              </button>
              <button className="ghost" onClick={() => setSelected(null)}>Fechar</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
