import React, { useState, useMemo } from 'react';
import { Step } from './Step';
import { StepInput } from './StepInput';
import { StepOutput } from './StepOutput';
import { CenariosMetricas } from './CenariosMetricas';
import {
  calculateVendas,
  calculateLeads,
  calculateInvestimento,
  calculateRoas,
} from '../lib/calculator';
import '../styles/dashboard.css';

export const Dashboard: React.FC = () => {
  const [meta, setMeta] = useState<string>('');
  const [ticketMedio, setTicketMedio] = useState<string>('');
  const [taxaConversao, setTaxaConversao] = useState<string>('');
  const [cpl, setCpl] = useState<string>('');

  const metaNum = parseFloat(meta) || 0;
  const ticketNum = parseFloat(ticketMedio) || 0;
  const taxaNum = parseFloat(taxaConversao) || 0;
  const cplNum = parseFloat(cpl) || 0;

  const vendas = useMemo(
    () => calculateVendas(metaNum, ticketNum),
    [metaNum, ticketNum]
  );

  const leads = useMemo(
    () => calculateLeads(vendas, taxaNum),
    [vendas, taxaNum]
  );

  const investimento = useMemo(
    () => calculateInvestimento(leads, cplNum),
    [leads, cplNum]
  );

  const roas = useMemo(
    () => calculateRoas(metaNum, investimento),
    [metaNum, investimento]
  );

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
  };

  const formatNumber = (value: number) => {
    return Math.round(value);
  };

  return (
    <main className="dashboard" role="main">
      <h1>Calculadora de Metas</h1>

      {/* Step 1 */}
      <Step number={1} title="Meta de Faturamento">
        <StepInput
          label="Quanto você quer faturar?"
          value={meta}
          onChange={setMeta}
          unit="R$"
        />
      </Step>

      {/* Step 2 */}
      <Step number={2} title="Vendas Necessárias">
        <StepInput
          label="Qual seu ticket médio?"
          value={ticketMedio}
          onChange={setTicketMedio}
          unit="R$"
        />
        <StepOutput
          label="Vendas necessárias"
          value={vendas > 0 ? formatNumber(vendas) : null}
          unit="vendas"
        />
      </Step>

      {/* Step 3 */}
      <Step number={3} title="Leads Necessários">
        <StepInput
          label="Qual sua taxa de conversão média?"
          value={taxaConversao}
          onChange={setTaxaConversao}
          unit="%"
        />
        <StepOutput
          label="Leads necessários"
          value={leads > 0 ? formatNumber(leads) : null}
          unit="leads"
        />
      </Step>

      {/* Step 4 */}
      <Step number={4} title="Investimento em Anúncios">
        <StepInput
          label="Qual seu custo por lead (CPL)?"
          value={cpl}
          onChange={setCpl}
          unit="R$"
        />
        <StepOutput
          label="Investimento necessário"
          value={investimento > 0 ? formatCurrency(investimento) : null}
        />
      </Step>

      {/* Step 5 */}
      <Step number={5} title="Cenários de Campanha">
        {cplNum > 0 && (
          <CenariosMetricas
            cplDesejado={cplNum}
            onAplicar={() => {}}
          />
        )}
      </Step>

      {/* Step 6 */}
      <Step number={6} title="ROAS">
        <StepOutput
          label="Seu ROAS esperado"
          value={roas > 0 ? `${formatNumber(roas)}x` : null}
        />
      </Step>
    </main>
  );
};
