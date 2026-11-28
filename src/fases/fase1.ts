import type { CasoEsperado } from '../logica/calcularCircuito';
export const fase1 = {
  titulo: 'Porta de segurança',
  texto: 'O LED só acende se o botão A e o botão B estiverem apertados.',
  entradas: [{ id: 'A', nome: 'A' }, { id: 'B', nome: 'B' }],
  saida: { id: 'LED', nome: 'LED' },
  tabelaEsperada: [
    { entradas: { A: false, B: false }, saida: false },
    { entradas: { A: false, B: true }, saida: false },
    { entradas: { A: true, B: false }, saida: false },
    { entradas: { A: true, B: true }, saida: true },
  ] satisfies CasoEsperado[],
  pecasDisponiveis: ['AND', 'OR', 'NOT'] as const,
};
