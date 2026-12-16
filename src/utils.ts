// src/utils.ts
import { CapacidadeTecnica, NivelDesempenho } from './types';

export const CAPACIDADES_OFICIAIS: CapacidadeTecnica[] = [
  // LIDT - Leitura e Interpretação de Desenho Técnico
  { id: 'lidt-1', ucId: 'LIDT', codigo: 'LIDT - CAP. 1', descricao: 'Interpretar desenhos técnicos de peças a partir de projetos da metalmecânica.' },
  { id: 'lidt-2', ucId: 'LIDT', codigo: 'LIDT - CAP. 2', descricao: 'Elaborar croquis de peças em projeção ortogonal e em perspectiva à mão livre, a partir de modelos.' },
  { id: 'lidt-3', ucId: 'LIDT', codigo: 'LIDT - CAP. 3', descricao: 'Interpretar desenho técnico de montagem de conjunto e subconjuntos a partir de projetos da metalmecânica.' },
  { id: 'lidt-4', ucId: 'LIDT', codigo: 'LIDT - CAP. 4', descricao: 'Interpretar tolerância dimensional, geométrica e de acabamento superficial em desenho técnico.' },

  // CIEMA - Ciências dos Materiais
  { id: 'ciema-1', ucId: 'CIEMA', codigo: 'CIEMA - CAP. 1', descricao: 'Identificar componentes da estrutura atômica e a organização da tabela periódica.' },
  { id: 'ciema-2', ucId: 'CIEMA', codigo: 'CIEMA - CAP. 2', descricao: 'Identificar a classificação e as propriedades dos materiais.' },
  { id: 'ciema-3', ucId: 'CIEMA', codigo: 'CIEMA - CAP. 3', descricao: 'Identificar grandezas físicas.' },

  // CRD - Controle Dimensional
  { id: 'crd-1', ucId: 'CRD', codigo: 'CRD - CAP. 1', descricao: 'Identificar a importância da metrologia na indústria metalmecânica.' },
  { id: 'crd-2', ucId: 'CRD', codigo: 'CRD - CAP. 2', descricao: 'Medir peças com escala.' },
  { id: 'crd-3', ucId: 'CRD', codigo: 'CRD - CAP. 3', descricao: 'Medir peças com trena.' },
  { id: 'crd-4', ucId: 'CRD', codigo: 'CRD - CAP. 4', descricao: 'Medir peças com paquímetro.' },
  { id: 'crd-5', ucId: 'CRD', codigo: 'CRD - CAP. 5', descricao: 'Medir peças no sistema métrico com micrômetro.' },
  { id: 'crd-6', ucId: 'CRD', codigo: 'CRD - CAP. 6', descricao: 'Verificar dimensões e perfis com verificadores.' },
  { id: 'crd-7', ucId: 'CRD', codigo: 'CRD - CAP. 7', descricao: 'Medir por comparação com relógio apalpador e comparador.' },
  { id: 'crd-8', ucId: 'CRD', codigo: 'CRD - CAP. 8', descricao: 'Medir peças com goniômetro.' },

  // FUSI - Fundamentos da Usinagem
  { id: 'fusi-1', ucId: 'FUSI', codigo: 'FUSI - CAP. 1', descricao: 'Selecionar ferramentas aplicadas na montagem e desmontagem de elementos de máquina.' },
  { id: 'fusi-2', ucId: 'FUSI', codigo: 'FUSI - CAP. 2', descricao: 'Relacionar os processos de fabricação à sua aplicação na indústria.' },
  { id: 'fusi-3', ucId: 'FUSI', codigo: 'FUSI - CAP. 3', descricao: 'Relacionar os tipos de manutenção à sua aplicação na indústria.' },
  { id: 'fusi-4', ucId: 'FUSI', codigo: 'FUSI - CAP. 4', descricao: 'Elaborar plano de trabalho de acordo com normas e procedimentos de meio ambiente, de saúde e segurança no trabalho.' },
  { id: 'fusi-5', ucId: 'FUSI', codigo: 'FUSI - CAP. 5', descricao: 'Definir os parâmetros de usinagem de torneamento e fresagem convencional de acordo com as especificações técnicas.' },
  { id: 'fusi-6', ucId: 'FUSI', codigo: 'FUSI - CAP. 6', descricao: 'Realizar operações de baixa complexidade em torno convencional de acordo com as especificações, normas técnicas e de saúde e segurança no trabalho.' },
  { id: 'fusi-7', ucId: 'FUSI', codigo: 'FUSI - CAP. 7', descricao: 'Realizar operações de baixa complexidade em fresadora convencional de acordo com as especificações, normas técnicas e de saúde e segurança no trabalho.' },
  { id: 'fusi-8', ucId: 'FUSI', codigo: 'FUSI - CAP. 8', descricao: 'Realizar operações de furação de acordo com as especificações, normas técnicas e de saúde e segurança no trabalho.' },
  { id: 'fusi-9', ucId: 'FUSI', codigo: 'FUSI - CAP. 9', descricao: 'Realizar operações de rosqueamento de acordo com as especificações, normas técnicas e de saúde e segurança no trabalho.' },
  { id: 'fusi-10', ucId: 'FUSI', codigo: 'FUSI - CAP. 10', descricao: 'Realizar operações de ajustagem em peças por meio de ferramentas manuais de acordo com as especificações e normas técnicas e de saúde e segurança no trabalho.' },
  { id: 'fusi-11', ucId: 'FUSI', codigo: 'FUSI - CAP. 11', descricao: 'Controlar a qualidade das peças usinadas em tornos e fresadoras convencionais, visualmente e por meio de instrumentos de acordo com as especificações técnicas.' },
  { id: 'fusi-12', ucId: 'FUSI', codigo: 'FUSI - CAP. 12', descricao: 'Aplicar os procedimentos de refrigeração nos processos de torneamento e fresagem convencional.' },

  // MAP - Matemática Aplicada
  { id: 'map-1', ucId: 'MAP', codigo: 'MAP - CAP. 1', descricao: 'Realizar cálculos matemáticos básicos aplicados a processos mecânicos e operacionais.' },
  { id: 'map-2', ucId: 'MAP', codigo: 'MAP - CAP. 2', descricao: 'Realizar cálculos com figuras e sólidos geométricos para determinação de áreas, volumes e perímetros.' },
  { id: 'map-3', ucId: 'MAP', codigo: 'MAP - CAP. 3', descricao: 'Realizar cálculos trigonométricos em triângulos retângulos aplicados a inclinações e coordenadas de usinagem.' },
  { id: 'map-4', ucId: 'MAP', codigo: 'MAP - CAP. 4', descricao: 'Realizar cálculos de conversão de unidades de medida (sistema métrico e polegadas).' },

  // MINDU - Metrologia Industrial
  { id: 'mindu-1', ucId: 'MINDU', codigo: 'MINDU - CAP. 1', descricao: 'Medir peças por meio de instrumentos da ordem direta, de acordo com especificações técnicas.' },
  { id: 'mindu-2', ucId: 'MINDU', codigo: 'MINDU - CAP. 2', descricao: 'Medir peças por meio de instrumentos da ordem indireta, de acordo com especificações técnicas.' },
  { id: 'mindu-3', ucId: 'MINDU', codigo: 'MINDU - CAP. 3', descricao: 'Medir a dureza de materiais de acordo com especificações técnicas.' },
  { id: 'mindu-4', ucId: 'MINDU', codigo: 'MINDU - CAP. 4', descricao: 'Medir perfil de peças por meio de imagens projetadas, de acordo com especificações técnicas.' },
  { id: 'mindu-5', ucId: 'MINDU', codigo: 'MINDU - CAP. 5', descricao: 'Medir tridimensionalmente peças de acordo com especificações técnicas.' },
  { id: 'mindu-6', ucId: 'MINDU', codigo: 'MINDU - CAP. 6', descricao: 'Medir peças digitalmente por meio de sistemas de medição por visão de acordo com especificações técnicas.' },
  { id: 'mindu-7', ucId: 'MINDU', codigo: 'MINDU - CAP. 7', descricao: 'Medir peças com braço de medição portátil de acordo com especificações técnicas.' },
  { id: 'mindu-8', ucId: 'MINDU', codigo: 'MINDU - CAP. 8', descricao: 'Testar a funcionalidade de peças e conjuntos de acordo com especificações técnicas.' },

  // PRUSC - Processos de Usinagem Convencional
  { id: 'prusc-1', ucId: 'PRUSC', codigo: 'PRUSC - CAP. 1', descricao: 'Realizar operações em torno convencional de acordo com as especificações, normas técnicas e de saúde e segurança no trabalho.' },
  { id: 'prusc-2', ucId: 'PRUSC', codigo: 'PRUSC - CAP. 2', descricao: 'Realizar operações em fresadora convencional de acordo com as especificações, normas técnicas e de saúde e segurança no trabalho.' },
  { id: 'prusc-3', ucId: 'PRUSC', codigo: 'PRUSC - CAP. 3', descricao: 'Realizar operações de serramento por meio de máquinas de acordo com as especificações, normas técnicas e de saúde e segurança no trabalho.' },
  { id: 'prusc-4', ucId: 'PRUSC', codigo: 'PRUSC - CAP. 4', descricao: 'Realizar a montagem de conjuntos mecânicos de acordo com as especificações e normas técnicas e de saúde e segurança no trabalho.' },
  { id: 'prusc-5', ucId: 'PRUSC', codigo: 'PRUSC - CAP. 5', descricao: 'Definir os parâmetros e os processos de usinagem em retificas convencionais, de acordo com as especificações técnicas.' },
  { id: 'prusc-6', ucId: 'PRUSC', codigo: 'PRUSC - CAP. 6', descricao: 'Realizar o balanceamento do rebolo de acordo com as especificações, normas técnicas e de saúde e segurança no trabalho.' },
  { id: 'prusc-7', ucId: 'PRUSC', codigo: 'PRUSC - CAP. 7', descricao: 'Realizar operações em retificadoras cilíndricas de acordo com as especificações, normas técnicas e de saúde e segurança no trabalho.' },
  { id: 'prusc-8', ucId: 'PRUSC', codigo: 'PRUSC - CAP. 8', descricao: 'Realizar operações em retificadoras planas de acordo com as especificações, normas técnicas e de saúde e segurança no trabalho.' }
];

export function getDescricaoRubrica(capacidadeId: string, nivel: NivelDesempenho): string {
  switch (nivel) {
    case 'NSA': return 'Não alcançou os critérios mínimos estabelecidos para esta capacidade técnica.';
    case 'APO': return 'Demonstra execução da capacidade técnica requerendo constante intervenção ou apoio pedagógico.';
    case 'PAR': return 'Executa as atividades de forma parcialmente autônoma, atendendo às normas técnicas essenciais.';
    case 'AUT': return 'Apresenta total autonomia e precisão na execução da capacidade segundo padrões industriais.';
    default: return '';
  }
}
```[cite: 2, 3, 18]

Com isso, os três arquivos (**`src/App.tsx`**, **`src/types.ts`** e **`src/utils.ts`**) já estão prontos e completos para **PRUSC** e **MINDU**[cite: 2, 3, 18]. Quer conferir ou enviar mais algum arquivo do projeto?
