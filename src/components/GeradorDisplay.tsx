import React from 'react';
import { GeradorConfig, GeradorState } from '../types';
import { FATOR_CRESCIMENTO_CUSTO } from '../gameConfig';

interface Props {
  config: GeradorConfig;
  state: GeradorState;
  feAtual: number;
  onComprar: (id: string) => void;
}

const GeradorDisplay: React.FC<Props> = ({ config, state, feAtual, onComprar }) => {
  const custoAtual = config.custoBase * Math.pow(FATOR_CRESCIMENTO_CUSTO, state.quantidade);
  const podeComprar = feAtual >= custoAtual;

  return (
    <div className={`gerador-card ${podeComprar ? '' : 'disabled'}`}>
      <div className="gerador-info">
        <h3>{config.nome}</h3>
        <p className="descricao">{config.descricao}</p>
        <p>Produz: {config.producaoBase.toFixed(1)} Axé/s cada</p>
      </div>
      <div className="gerador-compra">
        <span className="quantidade">{state.quantidade}</span>
        <button onClick={() => onComprar(config.id)} disabled={!podeComprar}>
          Comprar (Custo: {Math.ceil(custoAtual)} Fé)
        </button>
      </div>
    </div>
  );
};

export default GeradorDisplay;