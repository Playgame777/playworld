import { useId, type ReactNode } from "react";

const art: Record<number, ReactNode> = {
    // Órbita Zero
  1: (<>
    <circle cx="300" cy="90" r="62" fill="#8b7bff" />
    <ellipse cx="300" cy="90" rx="110" ry="20" fill="none" stroke="#c9c2ff" strokeWidth="5" transform="rotate(-18 300 90)" />
    <path d="M110 230 L220 150 L190 235 L150 222 Z" fill="#fff" />
    <path d="M110 230 L40 285 L135 245 Z" fill="#3fd0ff" />
  </>),
  // Ilha Perdida
  2: (<>
    <circle cx="290" cy="90" r="45" fill="#ffe08a" />
    <rect y="210" width="400" height="90" fill="#0b4f66" />
    <path d="M60 225 Q200 120 340 225 Z" fill="#0d2b24" />
    <path d="M195 175 Q185 120 205 80" stroke="#0d2b24" strokeWidth="10" fill="none" />
    <path d="M205 80 Q160 55 130 95 Q175 75 205 80 Q215 40 265 50 Q225 60 205 80 Q260 75 275 120 Q240 90 205 80" fill="#1fbf8f" />
  </>),
  // Turbo Neon
  3: (<>
    <circle cx="200" cy="150" r="80" fill="#ff4f93" />
    <rect y="170" width="400" height="130" fill="#12071f" />
    <path d="M185 170 L40 300 M215 170 L360 300 M200 180 V300" stroke="#36e0ff" strokeWidth="5" />
    <path d="M130 240 L160 205 H240 L270 240 V265 H130 Z" fill="#1f7aff" />
    <path d="M140 252 H175 M225 252 H260" stroke="#ff4f93" strokeWidth="9" />
  </>),
  // Gol de Rua
  4: (<>
    <path d="M0 220 H400 V300 H0 Z" fill="#12351f" />
    <path d="M70 220 V70 H330 V220 M70 110 H330 M70 160 H330 M135 70 V220 M200 70 V220 M265 70 V220" stroke="#ffffff55" strokeWidth="4" fill="none" />
    <circle cx="200" cy="205" r="52" fill="#fff" />
    <path d="M200 180 L224 198 L215 226 H185 L176 198 Z" fill="#111" />
  </>),
  // Blocos Mágicos
  5: (<>
    <g stroke="#0006" strokeWidth="4">
      <path d="M80 190 h60 v60 h-60z M140 190 h60 v60 h-60z M200 190 h60 v60 h-60z" fill="#ffb020" />
      <path d="M260 190 h60 v60 h-60z M260 130 h60 v60 h-60z" fill="#1f7aff" />
      <path d="M140 130 h60 v60 h-60z" fill="#e0457b" />
      <path d="M170 35 h60 v60 h-60z M230 35 h60 v60 h-60z" fill="#2fd3a0" />
    </g>
  </>),
  // Ninja Sombra
  6: (<>
    <circle cx="200" cy="125" r="100" fill="#d9dee8" />
    <path d="M140 300 Q145 185 200 180 Q255 185 260 300 Z" fill="#07080a" />
    <circle cx="200" cy="150" r="45" fill="#07080a" />
    <path d="M170 143 H230" stroke="#ff4d4d" strokeWidth="11" />
    <path d="M110 290 L300 80" stroke="#07080a" strokeWidth="8" />
  </>),
  // Reino Dragão
  7: (<>
    <circle cx="200" cy="120" r="85" fill="#ffb347" />
    <path d="M200 115 Q120 40 30 80 Q90 95 90 140 Q125 115 140 155 Q165 130 200 165 Q235 130 260 155 Q275 115 310 140 Q310 95 370 80 Q280 40 200 115 Z" fill="#2a0709" />
    <path d="M60 300 V215 H90 V235 H115 V215 H145 V260 H255 V215 H285 V235 H310 V215 H340 V300 Z" fill="#14040a" />
  </>),
  // Cesta Final
  8: (<>
    <rect x="120" y="35" width="160" height="105" fill="none" stroke="#fff" strokeWidth="7" />
    <path d="M160 140 H240 L225 195 H175 Z M170 140 L215 195 M230 140 L185 195" fill="none" stroke="#fff" strokeWidth="4" />
    <circle cx="200" cy="235" r="45" fill="#ff8a2a" />
    <path d="M155 235 H245 M200 190 V280 M168 204 Q195 235 168 266 M232 204 Q205 235 232 266" stroke="#3a1500" strokeWidth="4" fill="none" />
  </>),
};

export default function GameCover({ id, color }: { id: number; color: string }) {
  const gradient = useId();

  return (
    <svg className="art" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={gradient} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={color} />
          <stop offset="1" stopColor="#090b12" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill={`url(#${gradient})`} />
      {art[id]}
    </svg>
  );
}
