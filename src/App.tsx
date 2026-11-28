import { useCallback, useEffect, useMemo, useState } from 'react';
import { ReactFlow, Background, Controls, Handle, Position, addEdge, useEdgesState, useNodesState, type Connection, type Node, type Edge } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { calcularCircuito } from './logica/calcularCircuito';
import type { Circuito, TipoPorta } from './logica/tipos';
import './estilos.css';

type Dados = { label: string; active?: boolean; value?: boolean; onToggle?: () => void };
const tipos: TipoPorta[] = ['AND', 'OR', 'NOT', 'NAND', 'NOR', 'XOR', 'XNOR'];
const inicial: Node[] = [
  { id: 'entrada-1', position: { x: 40, y: 100 }, data: { label: 'Entrada 1', active: false }, type: 'entrada' },
  { id: 'entrada-2', position: { x: 40, y: 240 }, data: { label: 'Entrada 2', active: false }, type: 'entrada' },
  { id: 'LED', position: { x: 720, y: 170 }, data: { label: 'LED' }, type: 'saida' },
];

function Caixa({ data, tipo }: { data: Dados; tipo: string }) {
  const entradas = tipo === 'porta' ? (data.label === 'NOT' ? 1 : 5) : 1;
  return <div className={`caixa ${tipo} ${data.value ? 'ativo' : ''}`} onClick={tipo === 'entrada' ? data.onToggle : undefined}>
    {Array.from({ length: entradas }, (_, i) => <Handle key={i} type="target" position={Position.Left} id={`in-${i + 1}`} style={{ top: `${(i + 1) * 100 / (entradas + 1)}%` }} />)}
    <span>{data.label}</span>
    <Handle type="source" position={Position.Right} id="out" />
  </div>;
}
const nodeTypes = { entrada: (p: any) => <Caixa {...p} tipo="entrada" />, saida: (p: any) => <Caixa {...p} tipo="saida" />, porta: (p: any) => <Caixa {...p} tipo="porta" /> };

export default function App() {
  const [nodes, setNodes, onNodesChange] = useNodesState(inicial);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);
  const [selecionados, setSelecionados] = useState({ nodes: [] as string[], edges: [] as string[] });
  const circuito = useMemo<Circuito>(() => ({ entradas: nodes.filter(n => n.type === 'entrada').map(n => ({ id: n.id, nome: String(n.data.label) })), portas: nodes.filter(n => n.type === 'porta').map(n => ({ id: n.id, tipo: n.data.label as TipoPorta })), saidas: [{ id: 'LED', nome: 'LED' }], fios: edges.map(e => ({ origem: e.source, destino: e.target })) }), [nodes, edges]);
  const entradaValores = Object.fromEntries(nodes.filter(n => n.type === 'entrada').map(n => [n.id, Boolean(n.data.active)]));
  const valores = calcularCircuito(circuito, entradaValores);
  const nodesVisuais = nodes.map(n => ({ ...n, data: { ...n.data, value: valores[n.id], onToggle: () => setNodes(ns => ns.map(x => x.id === n.id ? { ...x, data: { ...x.data, active: !x.data.active } } : x)) } }));
  const onConnect = useCallback((c: Connection) => setEdges(es => addEdge({ ...c, id: `fio-${Date.now()}` }, es)), [setEdges]);
  const arrastar = (e: React.DragEvent, tipo: TipoPorta) => e.dataTransfer.setData('tipo-porta', tipo);
  const soltar = (e: React.DragEvent) => { e.preventDefault(); const tipo = e.dataTransfer.getData('tipo-porta') as TipoPorta; if (!tipo) return; const b = e.currentTarget.getBoundingClientRect(); setNodes(ns => [...ns, { id: `${tipo}-${Date.now()}`, type: 'porta', position: { x: e.clientX - b.left - 60, y: e.clientY - b.top - 35 }, data: { label: tipo } }]); };
  const apagar = useCallback(() => { const ids = new Set(selecionados.nodes); setNodes(ns => ns.filter(n => !ids.has(n.id))); setEdges(es => es.filter(e => !selecionados.edges.includes(e.id) && !ids.has(e.source) && !ids.has(e.target))); setSelecionados({ nodes: [], edges: [] }); }, [selecionados, setNodes, setEdges]);
  useEffect(() => { const fn = (e: KeyboardEvent) => { if ((e.key === 'Delete' || e.key === 'Backspace') && (selecionados.nodes.length || selecionados.edges.length)) { e.preventDefault(); apagar(); } }; window.addEventListener('keydown', fn); return () => window.removeEventListener('keydown', fn); }, [apagar, selecionados]);
  const adicionarEntrada = () => { const numero = nodes.filter(n => n.type === 'entrada').length + 1; setNodes(ns => [...ns, { id: `entrada-${Date.now()}`, position: { x: 40, y: 80 + numero * 100 }, type: 'entrada', data: { label: `Entrada ${numero}`, active: false } }]); };
  const limpar = () => { setNodes(inicial); setEdges([]); setSelecionados({ nodes: [], edges: [] }); };
  return <main><header><div><h1>Montador de circuitos</h1><p>Monte livremente seu circuito digital. Clique nas entradas para ligá-las.</p></div><div className="led-status"><span className={`led ${valores.LED ? 'aceso' : ''}`} /> LED {valores.LED ? 'ligado' : 'desligado'}</div></header><section className="layout"><aside><h2>Componentes</h2><button className="entrada-btn" onClick={adicionarEntrada}>+ Entrada</button>{tipos.map(tipo => <div className="peca" draggable onDragStart={e => arrastar(e, tipo)} key={tipo}>{tipo}</div>)}<p className="ajuda">AND, OR, NAND, NOR, XOR e XNOR têm 5 entradas. NOT tem 1.</p></aside><div className="editor" onDrop={soltar} onDragOver={e => e.preventDefault()}><ReactFlow nodes={nodesVisuais} edges={edges} nodeTypes={nodeTypes} onNodesChange={onNodesChange} onEdgesChange={onEdgesChange} onConnect={onConnect} onSelectionChange={({ nodes: ns, edges: es }) => setSelecionados({ nodes: ns.map(n => n.id), edges: es.map(e => e.id) })} fitView><Background /><Controls /></ReactFlow></div></section><div className="acoes"><button className="perigo" onClick={apagar} disabled={!selecionados.nodes.length && !selecionados.edges.length}>Apagar selecionado</button><button className="perigo" onClick={limpar}>Limpar circuito</button></div><p className="ajuda">Arraste componentes para a área, conecte os pontos e use Delete/Backspace para apagar.</p></main>;
}
