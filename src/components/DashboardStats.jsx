import React from 'react';
import { CheckCircle2, Truck, Clock, Activity } from 'lucide-react';

export default function DashboardStats({ vehicles }) {
  // Calculate stats
  const totalStops = vehicles.reduce((sum, v) => sum + v.stops.filter(s => s.type === 'delivery').length, 0);
  const completedStops = vehicles.reduce((sum, v) => sum + v.stops.filter(s => s.type === 'delivery' && s.status === 'Entregue').length, 0);
  const activeVehicles = vehicles.filter(v => v.status === 'Em Rota').length;
  
  const completionRate = totalStops > 0 ? Math.round((completedStops / totalStops) * 100) : 0;
  
  // Calculate average fuel/battery level
  const avgFuel = Math.round(vehicles.reduce((sum, v) => sum + v.fuelLevel, 0) / vehicles.length);

  return (
    <div className="stats-grid">
      {/* Total Deliveries */}
      <div className="glass-panel stat-card">
        <div className="stat-icon-wrapper cyan">
          <Activity size={22} className="stat-icon" />
        </div>
        <div className="stat-details">
          <span className="stat-label">Total de Entregas</span>
          <h3 className="stat-value">{totalStops}</h3>
          <span className="stat-subtext">Paradas programadas hoje</span>
        </div>
      </div>

      {/* Completed Deliveries */}
      <div className="glass-panel stat-card">
        <div className="stat-icon-wrapper green">
          <CheckCircle2 size={22} className="stat-icon" />
        </div>
        <div className="stat-details">
          <span className="stat-label">Taxa de Conclusão</span>
          <h3 className="stat-value">{completionRate}%</h3>
          <div className="stat-progress-bar-bg">
            <div 
              className="stat-progress-bar-fill green" 
              style={{ width: `${completionRate}%` }}
            ></div>
          </div>
          <span className="stat-subtext">{completedStops} de {totalStops} concluídas</span>
        </div>
      </div>

      {/* Active Vehicles */}
      <div className="glass-panel stat-card">
        <div className="stat-icon-wrapper purple">
          <Truck size={22} className="stat-icon" />
        </div>
        <div className="stat-details">
          <span className="stat-label">Frota Ativa</span>
          <h3 className="stat-value">{activeVehicles} <span className="stat-value-max">/ 3</span></h3>
          <span className="stat-subtext">Veículos em rota de entrega</span>
        </div>
      </div>

      {/* Average Fuel / Battery */}
      <div className="glass-panel stat-card">
        <div className="stat-icon-wrapper amber">
          <Clock size={22} className="stat-icon" />
        </div>
        <div className="stat-details">
          <span className="stat-label">Média de Energia/Comb.</span>
          <h3 className="stat-value">{avgFuel}%</h3>
          <div className="stat-progress-bar-bg">
            <div 
              className="stat-progress-bar-fill amber" 
              style={{ width: `${avgFuel}%` }}
            ></div>
          </div>
          <span className="stat-subtext">Autonomia geral da frota</span>
        </div>
      </div>

      <style>{`
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(1, 1fr);
          gap: 16px;
          width: 100%;
        }

        @media (min-width: 640px) {
          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (min-width: 1024px) {
          .stats-grid {
            grid-template-columns: repeat(4, 1fr);
          }
        }

        .stat-card {
          padding: 20px;
          display: flex;
          align-items: center;
          gap: 16px;
          position: relative;
          overflow: hidden;
        }

        .stat-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 4px;
          height: 100%;
          background: transparent;
        }

        .stat-card:hover {
          transform: translateY(-2px);
        }

        .stat-icon-wrapper {
          width: 48px;
          height: 48px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.05);
        }

        .stat-icon-wrapper.cyan {
          color: var(--primary-cyan);
          background: rgba(0, 242, 254, 0.1);
          border-color: rgba(0, 242, 254, 0.2);
          box-shadow: 0 0 10px rgba(0, 242, 254, 0.05);
        }
        
        .stat-icon-wrapper.green {
          color: var(--status-delivered);
          background: rgba(16, 185, 129, 0.1);
          border-color: rgba(16, 185, 129, 0.2);
          box-shadow: 0 0 10px rgba(16, 185, 129, 0.05);
        }

        .stat-icon-wrapper.purple {
          color: var(--primary-purple);
          background: rgba(168, 85, 247, 0.1);
          border-color: rgba(168, 85, 247, 0.2);
          box-shadow: 0 0 10px rgba(168, 85, 247, 0.05);
        }

        .stat-icon-wrapper.amber {
          color: var(--primary-amber);
          background: rgba(245, 158, 11, 0.1);
          border-color: rgba(245, 158, 11, 0.2);
          box-shadow: 0 0 10px rgba(245, 158, 11, 0.05);
        }

        .stat-details {
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .stat-label {
          font-size: 13px;
          color: var(--text-secondary);
          font-weight: 500;
        }

        .stat-value {
          font-size: 26px;
          font-weight: 800;
          color: var(--text-main);
          margin: 2px 0;
          display: flex;
          align-items: baseline;
          gap: 4px;
        }

        .stat-value-max {
          font-size: 14px;
          color: var(--text-muted);
          font-weight: 500;
        }

        .stat-progress-bar-bg {
          width: 100%;
          height: 4px;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 10px;
          margin: 6px 0;
          overflow: hidden;
        }

        .stat-progress-bar-fill {
          height: 100%;
          border-radius: 10px;
          transition: width 0.8s ease-out;
        }

        .stat-progress-bar-fill.green {
          background: var(--status-delivered);
          box-shadow: 0 0 8px rgba(16, 185, 129, 0.5);
        }

        .stat-progress-bar-fill.amber {
          background: var(--primary-amber);
          box-shadow: 0 0 8px rgba(245, 158, 11, 0.5);
        }

        .stat-subtext {
          font-size: 11px;
          color: var(--text-muted);
          margin-top: 2px;
        }
      `}</style>
    </div>
  );
}
