import type { Circuito, TipoPorta } from './tipos';

function calcularPorta(tipo: TipoPorta, valores: boolean[]): boolean {
  if (tipo === 'AND') return valores.every(Boolean);
  if (tipo === 'OR') return valores.some(Boolean);
  if (tipo === 'NOT') return !valores[0];
  if (tipo === 'NAND') return !valores.every(Boolean);
  if (tipo === 'NOR') return !valores.some(Boolean);
  if (tipo === 'XOR') return valores.filter(Boolean).length % 2 === 1;
  return valores.filter(Boolean).length % 2 === 0;
}

export function calcularCircuito(circuito: Circuito, valoresEntradas: Record<string, boolean>): Record<string, boolean> {
  const valores: Record<string, boolean> = { ...valoresEntradas };
  const pendentes = [...circuito.portas];
  let mudou = true;
  while (pendentes.length && mudou) {
    mudou = false;
    for (let i = pendentes.length - 1; i >= 0; i--) {
      const porta = pendentes[i];
      const fiosEntrada = circuito.fios.filter((fio) => fio.destino === porta.id);
      const entradas = fiosEntrada.map((fio) => valores[fio.origem]);
      if (entradas.length && entradas.every((valor) => valor !== undefined)) {
        valores[porta.id] = calcularPorta(porta.tipo, entradas);
        pendentes.splice(i, 1);
        mudou = true;
      }
    }
  }
  for (const saida of circuito.saidas) {
    const fio = circuito.fios.find((item) => item.destino === saida.id);
    valores[saida.id] = fio ? Boolean(valores[fio.origem]) : false;
  }
  return valores;
}

export type CasoEsperado = { entradas: Record<string, boolean>; saida: boolean };
export function testarCircuito(circuito: Circuito, casos: CasoEsperado[], saidaId: string) {
  return casos.map((caso) => {
    const valor = Boolean(calcularCircuito(circuito, caso.entradas)[saidaId]);
    return { ...caso, valorObtido: valor, passou: valor === caso.saida };
  });
}
