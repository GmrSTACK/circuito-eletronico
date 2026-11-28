import { describe, expect, it } from 'vitest';
import { calcularCircuito, testarCircuito } from './calcularCircuito';
import { fase1 } from '../fases/fase1';
import type { Circuito } from './tipos';
const circuito = (tipo: 'AND' | 'OR' | 'NOT'): Circuito => ({ entradas: [], portas: [{ id: 'P', tipo }], saidas: [{ id: 'S', nome: 'S' }], fios: [{ origem: 'A', destino: 'P' }, ...(tipo === 'NOT' ? [] : [{ origem: 'B', destino: 'P' }]), { origem: 'P', destino: 'S' }] });
describe('calcularCircuito', () => {
  it('calcula AND', () => expect(calcularCircuito(circuito('AND'), { A: true, B: false }).S).toBe(false));
  it('calcula OR', () => expect(calcularCircuito(circuito('OR'), { A: true, B: false }).S).toBe(true));
  it('calcula NOT', () => expect(calcularCircuito(circuito('NOT'), { A: false }).S).toBe(true));
  it('resolve a Fase 1 com AND', () => {
    const faseCircuito: Circuito = { entradas: fase1.entradas, portas: [{ id: 'AND', tipo: 'AND' }], saidas: [fase1.saida], fios: [{ origem: 'A', destino: 'AND' }, { origem: 'B', destino: 'AND' }, { origem: 'AND', destino: 'LED' }] };
    expect(testarCircuito(faseCircuito, fase1.tabelaEsperada, 'LED').every((caso) => caso.passou)).toBe(true);
  });
});
