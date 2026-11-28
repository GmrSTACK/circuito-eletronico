export type TipoPorta = 'AND' | 'OR' | 'NOT' | 'NAND' | 'NOR' | 'XOR' | 'XNOR';

export type Entrada = { id: string; nome: string };
export type Saida = { id: string; nome: string };
export type Porta = { id: string; tipo: TipoPorta };
export type Fio = { origem: string; destino: string };
export type Circuito = { entradas: Entrada[]; portas: Porta[]; saidas: Saida[]; fios: Fio[] };
