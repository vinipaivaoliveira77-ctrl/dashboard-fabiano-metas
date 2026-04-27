import React from 'react';
import { gerarCenariosParaCPL, calcularCPCParaCPL, calcularCPM } from '../lib/benchmarks';

interface CenariosMetricasProps {
  cplDesejado: number;
  onAplicar: () => void;
}

export const CenariosMetricas: React.FC<CenariosMetricasProps> = ({
  cplDesejado,
}) => {
  if (!cplDesejado || cplDesejado <= 0) {
    return null;
  }

  const cenarios = gerarCenariosParaCPL(cplDesejado);

  return (
    <div className="cenarios-container">
      <div className="cenarios-header">
        <h4>Cenários para Atingir CPL R$ {cplDesejado.toFixed(2)}</h4>
        <p>Compare 3 diferentes estratégias de campanha</p>
      </div>

      <div className="cenarios-grid">
        {cenarios.map((cenario, index) => {
          const cpcNecessario = calcularCPCParaCPL(
            cplDesejado,
            cenario.connectRate,
            cenario.taxaConversaoPagina
          );
          const cpmNecessario = calcularCPM(cpcNecessario);
          // Verificar: CPL resultante deve ser igual ao desejado
          const cplResultante =
            cpcNecessario / ((cenario.connectRate / 100) * (cenario.taxaConversaoPagina / 100));

          return (
            <div key={index} className={`cenario-card cenario-${index + 1}`}>
              <div style={{ marginBottom: '12px' }}>
                <h5>{cenario.nome}</h5>
                <p className="cenario-descricao">{cenario.descricao}</p>
              </div>

              <div className="metricas-cenario">
                <div className="metrica-cenario">
                  <span className="label">💰 CPM</span>
                  <span className="valor">R$ {cpmNecessario.toFixed(2)}</span>
                </div>
                <div className="metrica-cenario">
                  <span className="label">🔗 CPC</span>
                  <span className="valor">R$ {cpcNecessario.toFixed(2)}</span>
                </div>
              </div>

              <div className="metricas-cenario">
                <div className="metrica-cenario">
                  <span className="label">📞 Connect</span>
                  <span className="valor">{cenario.connectRate}%</span>
                </div>
                <div className="metrica-cenario">
                  <span className="label">✅ Taxa Conv.</span>
                  <span className="valor">{cenario.taxaConversaoPagina}%</span>
                </div>
              </div>

              <div className="cpl-cenario">
                <span>🎯 CPL Resultante:</span>
                <span className="cpl-valor">R$ {cplResultante.toFixed(2)}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
