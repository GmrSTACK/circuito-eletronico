# Montador de Circuitos Digitais

Um editor visual e interativo para montar circuitos lógicos digitais diretamente no navegador.

O projeto permite criar circuitos combinando entradas, portas lógicas e um LED de saída. A ideia é oferecer um espaço simples para experimentar conceitos de lógica digital, conectar componentes e observar o resultado em tempo real.

> **Status:** v1 — versão inicial em desenvolvimento.

## O que o projeto faz

- Permite adicionar quantas entradas digitais forem necessárias.
- Permite ligar e desligar as entradas clicando nelas.
- Permite arrastar componentes para a área de montagem.
- Permite conectar componentes visualmente por fios.
- Calcula o circuito continuamente conforme as entradas mudam.
- Mostra visualmente quando o LED está ligado ou desligado.
- Permite combinar portas em diferentes níveis, como `AND → NOT → XOR`.
- Permite selecionar e apagar componentes ou fios.
- Permite apagar usando o botão da interface, `Delete` ou `Backspace`.
- Permite limpar todo o circuito e começar novamente.

## Portas disponíveis

| Porta | Funcionamento | Entradas |
|---|---|---:|
| AND | Liga quando todas as entradas estão ligadas | 5 |
| OR | Liga quando pelo menos uma entrada está ligada | 5 |
| NOT | Inverte o sinal recebido | 1 |
| NAND | Inversão da porta AND | 5 |
| NOR | Inversão da porta OR | 5 |
| XOR | Liga quando há quantidade ímpar de sinais ligados | 5 |
| XNOR | Liga quando há quantidade par de sinais ligados | 5 |

As portas com cinco entradas podem ser usadas com apenas parte dos conectores ligados. Isso permite montar circuitos menores sem exigir que todas as entradas estejam ocupadas.

## Como usar

1. Inicie o projeto.
2. Clique em `+ Entrada` para criar novas entradas.
3. Clique em uma entrada para alternar entre ligada e desligada.
4. Arraste uma porta lógica da lista para o editor.
5. Conecte os pontos de saída e entrada dos componentes.
6. Combine quantas portas forem necessárias.
7. Observe o LED mudar de estado conforme o circuito é calculado.

Para remover algo, selecione o componente ou fio e use `Apagar selecionado`, `Delete` ou `Backspace`.

## Tecnologias

- **React** — construção da interface e gerenciamento do estado.
- **TypeScript** — tipagem e organização do código.
- **Vite** — servidor de desenvolvimento e build da aplicação.
- **React Flow** (`@xyflow/react`) — editor visual baseado em nós e conexões.
- **Vitest** — estrutura preparada para testes automatizados da lógica.
- **CSS** — estilos da interface e estados visuais do LED e dos componentes.

## Como executar localmente

É necessário ter o Node.js instalado.

```bash
npm install
npm run dev
```

Depois, abra o endereço exibido pelo Vite no terminal, normalmente:

```text
http://localhost:5173
```

## Scripts disponíveis

```bash
npm run dev      # inicia o servidor de desenvolvimento
npm run build    # verifica os tipos e gera a versão de produção
npm run test     # executa os testes
npm run preview  # pré-visualiza o build de produção
```

## Estrutura principal

```text
src/
├── App.tsx                    # interface e editor do circuito
├── estilos.css                # estilos da aplicação
└── logica/
    ├── calcularCircuito.ts    # avaliação das portas e dos sinais
    ├── calcularCircuito.test.ts
    └── tipos.ts               # tipos dos componentes e conexões
```

## Limitações atuais

Como esta é a **v1**, algumas funcionalidades ainda podem evoluir:

- O circuito possui uma saída LED principal.
- Ainda não há salvamento ou carregamento de projetos.
- Ainda não há exportação de circuitos como imagem ou arquivo.
- Ainda não há edição avançada dos nomes dos componentes.
- A interface ainda está focada em circuitos combinacionais básicos.
- O comportamento de ciclos e realimentação ainda não é tratado como em simuladores profissionais.

## Próximos passos possíveis

- Adicionar múltiplos LEDs e outros componentes de saída.
- Salvar e carregar circuitos.
- Criar nomes personalizados para entradas e portas.
- Adicionar temporizadores, clock e componentes de memória.
- Melhorar a organização automática dos circuitos.
- Adicionar zoom, minimapa e temas visuais.
- Exportar e importar projetos.
- Criar uma biblioteca maior de componentes digitais.

## Licença

Este projeto ainda não possui uma licença definida.
