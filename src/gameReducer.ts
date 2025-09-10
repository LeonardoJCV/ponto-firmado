import { GameState, GameAction } from './types';
import { GERADORES_CONFIG, FATOR_CRESCIMENTO_CUSTO } from './gameConfig';

// Função auxiliar para recalcular o Axé por segundo total
const recalcularAxePorSegundo = (geradoresState: GameState['geradores']): number => {
  let aps = 0;
  for (const id in geradoresState) {
    const geradorState = geradoresState[id];
    const geradorConfig = GERADORES_CONFIG[id];
    aps += geradorState.quantidade * geradorConfig.producaoBase;
  }
  return aps;
};

export const gameReducer = (state: GameState, action: GameAction): GameState => {
  switch (action.type) {
    case 'CLIQUE_FE':
      return { ...state, fe: state.fe + action.payload };

    case 'GAME_TICK':
      const { deltaTime } = action.payload;
      const axeGanho = state.axePorSegundo * deltaTime;
      return { ...state, axe: state.axe + axeGanho };

    case 'COMPRAR_GERADOR': {
      const { geradorId } = action.payload;
      const geradorConfig = GERADORES_CONFIG[geradorId];
      const geradorState = state.geradores[geradorId];
      const custo = geradorConfig.custoBase * Math.pow(FATOR_CRESCIMENTO_CUSTO, geradorState.quantidade);

      if (state.fe >= custo) {
        const geradoresAtualizados = {
          ...state.geradores,
          [geradorId]: { ...geradorState, quantidade: geradorState.quantidade + 1 },
        };

        const novoAxePorSegundo = recalcularAxePorSegundo(geradoresAtualizados);

        return {
          ...state,
          fe: state.fe - custo,
          geradores: geradoresAtualizados,
          axePorSegundo: novoAxePorSegundo,
        };
      }
      return state;
    }

    case 'LOAD_GAME':
      return { ...state, ...action.payload };

    default:
      throw new Error('Ação desconhecida no reducer.');
  }
};