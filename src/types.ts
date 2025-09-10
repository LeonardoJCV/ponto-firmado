// Descreve a configuração estática de um gerador
export interface GeradorConfig {
  id: string;
  nome: string;
  descricao: string;
  custoBase: number;
  producaoBase: number; // Axé por segundo
}

// Descreve o estado dinâmico de um gerador
export interface GeradorState {
  id: string;
  quantidade: number;
}

export interface GameState {
  fe: number;
  axe: number;
  axePorSegundo: number;
  geradores: Record<string, GeradorState>;
}

export type GameAction =
  | { type: 'CLIQUE_FE'; payload: number }
  | { type: 'GAME_TICK'; payload: { deltaTime: number } }
  | { type: 'COMPRAR_GERADOR'; payload: { geradorId: string } }
  | { type: 'LOAD_GAME'; payload: GameState };