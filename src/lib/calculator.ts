export const calculateVendas = (meta: number, ticketMedio: number): number => {
  if (ticketMedio === 0) return 0;
  return meta / ticketMedio;
};

export const calculateLeads = (vendas: number, taxaConversao: number): number => {
  if (taxaConversao === 0) return 0;
  return vendas / (taxaConversao / 100);
};

export const calculateInvestimento = (leads: number, cpl: number): number => {
  return leads * cpl;
};

export const calculateRoas = (meta: number, investimento: number): number => {
  if (investimento === 0) return 0;
  return meta / investimento;
};
