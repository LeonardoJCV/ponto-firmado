import { GeradorConfig } from './types';

export const GERADORES_CONFIG: Record<string, GeradorConfig> = {
  copoComAgua: {
    id: 'copoComAgua',
    nome: 'Copo com Água',
    descricao: 'Uma firmeza simples para atrair energias calmas.',
    custoBase: 15,
    producaoBase: 0.1,
  },
  velaBranca: {
    id: 'velaBranca',
    nome: 'Vela Branca',
    descricao: 'Ilumina o caminho e fortalece a conexão espiritual.',
    custoBase: 100,
    producaoBase: 1,
  },
  galhoDeArruda: {
    id: 'galhoDeArruda',
    nome: 'Galho de Arruda',
    descricao: 'Afasta energias negativas, purificando o ambiente.',
    custoBase: 1100,
    producaoBase: 8,
  },
  incenso: {
    id: 'incenso',
    nome: 'Incenso de Sândalo',
    descricao: 'Eleva as preces e harmoniza o congá.',
    custoBase: 12000,
    producaoBase: 47,
  },
};

// Constante para o crescimento do custo dos geradores
export const FATOR_CRESCIMENTO_CUSTO = 1.15;