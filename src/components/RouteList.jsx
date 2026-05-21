import React from 'react';
import { MapPin, CheckCircle2, Navigation, Clock, AlertCircle, Plus, Trash2, Home } from 'lucide-react';

export default function RouteList({ vehicle, onUpdateStatus, onDeleteStop, onOpenAddModal }) {
  if (!vehicle) {
    return (
      <div className="glass-panel route-empty-state">
        <MapPin size={32} className="text-muted mb-8 pulse-icon" />
        <p>Selecione um veículo à esquerda para gerenciar as rotas e paradas.</p>
      </div>
    );
  }

  // Separate depot from delivery stops
  const stops = vehicle.stops || [];

  return (
    <div className="glass-panel route-list-panel">
      <div className="route-list-header">
        <div>
          <h3 className="route-title">Rota de {vehicle.driver}</h3>
          <p className="route-subtitle">{vehicle.name} • {stops.length} Paradas Programadas</p>
        </div>
        <button 
          className="btn-glass btn-primary btn-sm"
          onClick={() => onOpenAddModal(vehicle.id)}
        >
          <Plus size={16} /> Adicionar Parada
        </button>
      </div>

      <div className="timeline-container">
        {stops.map((stop, index) => {
          const isDepot = stop.type === 'depot';
          
          return (
            <div className="timeline-item" key={stop.id}>
              {/* Timeline Connector lines */}
              {index < stops.length - 1 && <div className="timeline-line"></div>}

              {/* Timeline Bullet Node */}
              <div className={`timeline-bullet ${stop.status.toLowerCase().replace('â', 'a')} ${isDepot ? 'depot-bullet' : ''}`}>
                {isDepot ? (
                  <Home size={14} />
                ) : stop.status === 'Entregue' ? (
                  <CheckCircle2 size={14} />
                ) : stop.status === 'Em Trânsito' ? (
                  <Navigation size={14} className="spinning-nav" />
                ) : stop.status === 'Atrasado' ? (
                  <AlertCircle size={14} />
                ) : (
                  <Clock size={14} />
                )}
              </div>

              {/* Timeline Content */}
              <div className="timeline-content">
                <div className="stop-header">
                  <div>
                    <h5 className="stop-title">
                      {stop.title} {isDepot && <span className="depot-tag">ORIGEM</span>}
                    </h5>
                    <p className="stop-address">{stop.address}</p>
                  </div>
                  
                  {!isDepot && (
                    <button 
                      className="delete-stop-btn"
                      onClick={() => onDeleteStop(vehicle.id, stop.id)}
                      title="Excluir Parada"
                    >
                      <Trash2 size={13} />
                    </button>
                  )}
                </div>

                <div className="stop-footer">
                  <div className="stop-meta">
                    {stop.weight > 0 && <span className="stop-weight">{stop.weight} kg</span>}
                    {stop.time && <span className="stop-time">Hora Prevista: {stop.time}</span>}
                  </div>

                  {!isDepot && (
                    <div className="status-selector-container">
                      <select
                        value={stop.status}
                        onChange={(e) => onUpdateStatus(vehicle.id, stop.id, e.target.value)}
                        className={`status-select-dropdown ${stop.status.toLowerCase().replace('â', 'a').replace('ô', 'o')}`}
                      >
                        <option value="Pendente">Pendente</option>
                        <option value="Em Trânsito">Em Trânsito</option>
                        <option value="Entregue">Entregue</option>
                        <option value="Atrasado">Atrasado</option>
                      </select>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <style>{`
        .route-empty-state {
          padding: 40px 20px;
          text-align: center;
          color: var(--text-secondary);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 12px;
          min-height: 250px;
        }

        .pulse-icon {
          animation: pulseIcon 2s infinite;
          color: var(--text-muted);
        }

        @keyframes pulseIcon {
          0% { transform: scale(1); opacity: 0.5; }
          50% { transform: scale(1.1); opacity: 0.8; }
          100% { transform: scale(1); opacity: 0.5; }
        }

        .route-list-panel {
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .route-list-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-bottom: 12px;
          border-bottom: 1px solid var(--glass-border);
        }

        .route-title {
          font-size: 16px;
          font-weight: 700;
          color: #fff;
        }

        .route-subtitle {
          font-size: 11px;
          color: var(--text-secondary);
        }

        .btn-sm {
          padding: 6px 12px;
          font-size: 12px;
          border-radius: 6px;
        }

        /* Timeline Styling */
        .timeline-container {
          display: flex;
          flex-direction: column;
          position: relative;
          padding-left: 10px;
        }

        .timeline-item {
          display: flex;
          position: relative;
          padding-bottom: 24px;
          gap: 16px;
        }

        .timeline-item:last-child {
          padding-bottom: 0;
        }

        .timeline-line {
          position: absolute;
          left: 13px;
          top: 26px;
          bottom: -10px;
          width: 2px;
          background: rgba(255, 255, 255, 0.06);
          z-index: 1;
        }

        .timeline-bullet {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2;
          flex-shrink: 0;
          font-size: 12px;
          background: #1e293b;
          border: 2px solid var(--text-muted);
          color: var(--text-secondary);
          transition: var(--transition-smooth);
        }

        .timeline-bullet.depot-bullet {
          border-color: #fff;
          color: #fff;
          background: rgba(255, 255, 255, 0.1);
        }

        .timeline-bullet.entregue {
          border-color: var(--status-delivered);
          color: var(--status-delivered);
          background: var(--status-delivered-bg);
          box-shadow: 0 0 10px rgba(16, 185, 129, 0.2);
        }

        .timeline-bullet.em-transito {
          border-color: var(--status-transit);
          color: var(--status-transit);
          background: var(--status-transit-bg);
          box-shadow: 0 0 10px rgba(59, 130, 246, 0.2);
        }

        .timeline-bullet.atrasado {
          border-color: var(--status-delayed);
          color: var(--status-delayed);
          background: var(--status-delayed-bg);
          box-shadow: 0 0 10px rgba(239, 68, 68, 0.2);
        }

        .timeline-bullet.pendente {
          border-color: var(--status-pending);
          color: var(--status-pending);
          background: var(--status-pending-bg);
        }

        .spinning-nav {
          animation: spinNav 4s linear infinite;
        }

        @keyframes spinNav {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .timeline-content {
          flex: 1;
          background: rgba(255, 255, 255, 0.015);
          border: 1px solid rgba(255, 255, 255, 0.02);
          border-radius: 10px;
          padding: 12px;
          display: flex;
          flex-direction: column;
          gap: 10px;
          transition: var(--transition-smooth);
        }

        .timeline-content:hover {
          background: rgba(255, 255, 255, 0.03);
          border-color: rgba(255, 255, 255, 0.05);
        }

        .stop-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 12px;
        }

        .stop-title {
          font-size: 13px;
          font-weight: 700;
          color: #fff;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .depot-tag {
          font-size: 9px;
          background: rgba(255, 255, 255, 0.1);
          color: #fff;
          padding: 2px 6px;
          border-radius: 4px;
          letter-spacing: 0.5px;
        }

        .stop-address {
          font-size: 11px;
          color: var(--text-secondary);
          margin-top: 2px;
        }

        .delete-stop-btn {
          background: transparent;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          padding: 4px;
          border-radius: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: var(--transition-smooth);
        }

        .delete-stop-btn:hover {
          color: var(--accent-red);
          background: rgba(239, 68, 68, 0.1);
        }

        .stop-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-top: 1px solid rgba(255, 255, 255, 0.03);
          padding-top: 8px;
        }

        .stop-meta {
          display: flex;
          gap: 8px;
          font-size: 10px;
          color: var(--text-muted);
        }

        .stop-weight {
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.04);
          padding: 2px 6px;
          border-radius: 4px;
        }

        .stop-time {
          padding: 2px 0;
        }

        .status-selector-container {
          position: relative;
        }

        .status-select-dropdown {
          background: #1e293b;
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: #fff;
          font-size: 11px;
          font-weight: 600;
          border-radius: 6px;
          padding: 3px 6px;
          cursor: pointer;
          font-family: var(--font-sans);
          transition: var(--transition-smooth);
        }

        .status-select-dropdown:hover {
          border-color: rgba(255, 255, 255, 0.2);
        }

        .status-select-dropdown.entregue {
          color: var(--status-delivered);
          border-color: rgba(16, 185, 129, 0.3);
          background: var(--status-delivered-bg);
        }

        .status-select-dropdown.em-transito {
          color: var(--status-transit);
          border-color: rgba(59, 130, 246, 0.3);
          background: var(--status-transit-bg);
        }

        .status-select-dropdown.atrasado {
          color: var(--status-delayed);
          border-color: rgba(239, 68, 68, 0.3);
          background: var(--status-delayed-bg);
        }

        .status-select-dropdown.pendente {
          color: var(--status-pending);
          border-color: rgba(245, 158, 11, 0.3);
          background: var(--status-pending-bg);
        }
      `}</style>
    </div>
  );
}
