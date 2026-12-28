export type Game = {
  id: number;
  name: string;
  category: string;
  icon: string;
  color: string;
  players: number;
  featured?: boolean;
  text: string;
};

export const categories = ["Todos", "Ação", "Aventura", "Corrida", "Esportes", "Puzzle"];

export const games: Game[] = [
  { id: 1, name: "Órbita Zero", category: "Ação", icon: "🚀", color: "#6c4cf1", players: 82, featured: true, text: "Defenda sua estação contra ondas de naves." },
  { id: 2, name: "Ilha Perdida", category: "Aventura", icon: "🏝️", color: "#0f9d8a", players: 64, featured: true, text: "Explore ruínas e descubra segredos." },
  { id: 3, name: "Turbo Neon", category: "Corrida", icon: "🏎️", color: "#e0457b", players: 97, featured: true, text: "Corridas noturnas em alta velocidade." },
  { id: 4, name: "Gol de Rua", category: "Esportes", icon: "⚽", color: "#2f9e44", players: 120, text: "Partidas rápidas de 3 contra 3." },
  { id: 5, name: "Blocos Mágicos", category: "Puzzle", icon: "🧩", color: "#d9730d", players: 75, text: "Encaixe peças e limpe o tabuleiro." },
  { id: 6, name: "Ninja Sombra", category: "Ação", icon: "🥷", color: "#495057", players: 58, text: "Furtividade e reflexos rápidos." },
  { id: 7, name: "Reino Dragão", category: "Aventura", icon: "🐉", color: "#c92a2a", players: 110, text: "Construa seu herói e salve o reino." },
  { id: 8, name: "Cesta Final", category: "Esportes", icon: "🏀", color: "#1971c2", players: 41, text: "Arremesse antes do cronômetro zerar." },
];
