// Benchmarks de mercado para tráfego pago (Meta Ads Brasil - Infoprodutos)
// Connect Rate: Acima de 80% = Ótimo | 65-80% = Médio | Abaixo de 65% = Baixo

export interface CenarioCPL {
  nome: string;
  descricao: string;
  connectRate: number; // Acima de 65%
  taxaConversaoPagina: number;
}

export const calcularCPL = (
  cpc: number,
  connectRate: number,
  taxaConversaoPagina: number
): number => {
  // Fórmula: CPL = CPC / (Connect Rate × Taxa de Conversão da Página)
  const connectRateDecimal = connectRate / 100;
  const taxaConversaoDecimal = taxaConversaoPagina / 100;

  if (connectRateDecimal === 0 || taxaConversaoDecimal === 0) return 0;

  return cpc / (connectRateDecimal * taxaConversaoDecimal);
};

export const gerarCenariosParaCPL = (cplDesejado: number): CenarioCPL[] => {
  // Gera 3 cenários diferentes que resultam EXATAMENTE no CPL desejado
  // Fórmula: CPC = CPL × Connect Rate × Taxa Conversão

  if (!cplDesejado || cplDesejado <= 0) {
    return [];
  }

  return [
    {
      nome: 'Cenário 1: Alto Connect, Média Conversão',
      descricao: 'Muitas pessoas visitam e deixam contato (85%), conversão média (12%)',
      connectRate: 85,
      taxaConversaoPagina: 12,
    },
    {
      nome: 'Cenário 2: Médio-Alto Connect, Alta Conversão',
      descricao: 'Bom Connect (75%), visitantes com alta conversão (15%)',
      connectRate: 75,
      taxaConversaoPagina: 15,
    },
    {
      nome: 'Cenário 3: Médio Connect, Conversão Excelente',
      descricao: 'Connect moderado (70%), mas taxa de conversão muito alta (18%)',
      connectRate: 70,
      taxaConversaoPagina: 18,
    },
  ];
};

export const calcularCPCParaCPL = (
  cplDesejado: number,
  connectRate: number,
  taxaConversaoPagina: number
): number => {
  // Inverte a fórmula: CPC = CPL × Connect Rate × Taxa Conversão
  const connectRateDecimal = connectRate / 100;
  const taxaConversaoDecimal = taxaConversaoPagina / 100;

  return cplDesejado * connectRateDecimal * taxaConversaoDecimal;
};

export const calcularCPM = (cpc: number): number => {
  // CPM = CPC × fator (relação de mercado para lead generation)
  return cpc * 50;
};
