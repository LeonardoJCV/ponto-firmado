import React from 'react';

interface Props {
  nome: string;
  valor: number;
  simbolo: string;
  taxaPorSegundo?: number;
}

// Função para formatar números grandes
const formatarNumero = (num: number): string => {
  if (num < 1000) return Math.floor(num).toString();
  const sufixos = ['', 'k', 'M', 'B', 'T'];
  const i = Math.floor(Math.log10(num) / 3);
  const valorFormatado = (num / Math.pow(1000, i)).toFixed(2);
  return `${valorFormatado}${sufixos[i]}`;
};


const RecursoDisplay: React.FC<Props> = ({ nome, valor, simbolo, taxaPorSegundo }) => {
  return (
    <div className="recurso-card">
      <h2>{simbolo} {nome}: {formatarNumero(valor)}</h2>
      {taxaPorSegundo !== undefined && <p>{formatarNumero(taxaPorSegundo)} por segundo</p>}
    </div>
  );
};

export default RecursoDisplay;