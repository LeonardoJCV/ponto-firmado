import React, { useReducer, useEffect, useRef } from 'react';
import { GameState } from './types';
import { gameReducer } from './gameReducer';
import { GERADORES_CONFIG } from './gameConfig';
import RecursoDisplay from './components/RecursoDisplay';
import GeradorDisplay from './components/GeradorDisplay';
import './App.css';

const criarEstadoInicial = (): GameState => {
  const geradoresState: GameState['geradores'] = {};
  for (const id in GERADORES_CONFIG) {
    geradoresState[id] = { id, quantidade: 0 };
  }
  return {
    fe: 0,
    axe: 0,
    axePorSegundo: 0,
    geradores: geradoresState,
  };
};

function App() {
  const [state, dispatch] = useReducer(gameReducer, criarEstadoInicial());
  const ultimoTick = useRef(Date.now());

  // Carregar o jogo do localStorage ao iniciar
  useEffect(() => {
    const savedGame = localStorage.getItem('firmaPontoSave');
    if (savedGame) {
      try {
        const parsedGame: GameState = JSON.parse(savedGame);
        // Garante que o estado carregado é compatível com a config atual
        const estadoInicial = criarEstadoInicial();
        parsedGame.geradores = { ...estadoInicial.geradores, ...parsedGame.geradores };
        dispatch({ type: 'LOAD_GAME', payload: parsedGame });
      } catch (error) {
        console.error("Falha ao carregar o jogo salvo:", error);
      }
    }
  }, []);

  // Salvar o jogo no localStorage sempre que o estado mudar
  useEffect(() => {
    localStorage.setItem('firmaPontoSave', JSON.stringify(state));
  }, [state]);

  useEffect(() => {
    const gameLoop = setInterval(() => {
      const now = Date.now();
      const deltaTime = (now - ultimoTick.current) / 1000;
      dispatch({ type: 'GAME_TICK', payload: { deltaTime } });
      ultimoTick.current = now;
    }, 1000);

    return () => clearInterval(gameLoop);
  }, []);


  const handleComprarGerador = (geradorId: string) => {
    dispatch({ type: 'COMPRAR_GERADOR', payload: { geradorId } });
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>Firma Ponto</h1>
      </header>
      <main className="game-container">
        <section className="recursos-container">
          <RecursoDisplay nome="Fé" valor={state.fe} simbolo="🙏" />
          <RecursoDisplay nome="Axé" valor={state.axe} simbolo="✨" taxaPorSegundo={state.axePorSegundo} />
        </section>

        <section className="acao-container">
          <button className="clique-btn" onClick={() => dispatch({ type: 'CLIQUE_FE', payload: 1 })}>
            Orar (Gerar Fé)
          </button>
        </section>
        
        <section className="geradores-container">
          <h2>Firmezas do Congá</h2>
          {Object.values(GERADORES_CONFIG).map((config) => (
            <GeradorDisplay
              key={config.id}
              config={config}
              state={state.geradores[config.id]}
              feAtual={state.fe}
              onComprar={handleComprarGerador}
            />
          ))}
        </section>
      </main>
    </div>
  );
}

export default App;