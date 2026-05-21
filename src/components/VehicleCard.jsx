import React from 'react';
import { Battery, Zap, Fuel, User, Phone, CheckCircle, Navigation, AlertTriangle, Trash2, Edit2 } from 'lucide-react';

export default function VehicleCard({ vehicle, isSelected, onClick, onDeleteVehicle, onEditVehicle }) {
  const getStatusBadge = (status) => {
    switch (status) {
      case 'Em Rota':
        return <span className="badge badge-transit">Em Rota</span>;
      case 'Disponível':
        return <span className="badge badge-delivered">Disponível</span>;
      case 'Manutenção':
        return <span className="badge badge-delayed">Manutenção</span>;
      default:
        return <span className="badge">{status}</span>;
    }
  };

  const getFuelIcon = (type, level) => {
    if (type === 'Bateria') {
      return (
        <div className="fuel-indicator">
          <Zap size={14} className="fuel-icon battery-flash" />
          <span>{level}%</span>
        </div>
      );
    }
    return (
      <div className="fuel-indicator">
        <Fuel size={14} className="fuel-icon" />
        <span>{level}%</span>
      </div>
    );
  };

  // Compute number of completed deliveries
  const deliveryStops = vehicle.stops.filter(s => s.type === 'delivery');
  const completedCount = deliveryStops.filter(s => s.status === 'Entregue').length;
  const totalCount = deliveryStops.length;

  return (
    <div 
      className={`glass-panel vehicle-card ${isSelected ? 'selected' : ''}`}
      onClick={onClick}
      style={{ '--border-accent': vehicle.color }}
    >
      <div className="vehicle-header">
        <div>
          <h4 className="vehicle-name">{vehicle.name}</h4>
          <span className="vehicle-sub">{vehicle.type} • {vehicle.model}</span>
        </div>
        <div className="vehicle-header-actions">
          {getStatusBadge(vehicle.status)}
          <button 
            className="edit-vehicle-btn"
            onClick={(e) => {
              e.stopPropagation(); // Prevent card selection
              onEditVehicle(vehicle);
            }}
            title="Editar Veículo"
          >
            <Edit2 size={12} />
          </button>
          <button 
            className="delete-vehicle-btn"
            onClick={(e) => {
              e.stopPropagation(); // Prevent card selection
              onDeleteVehicle(vehicle.id);
            }}
            title="Excluir Veículo"
          >
            <Trash2 size={13} />
          </button>
        </div>
      </div>

      <div className="driver-info">
        <div className="driver-avatar" style={{ backgroundColor: `${vehicle.color}22`, border: `1px solid ${vehicle.color}` }}>
          <span style={{ color: vehicle.color }}>{vehicle.driverAvatar}</span>
        </div>
        <div className="driver-details">
          <span className="driver-name">{vehicle.driver}</span>
          <span className="driver-sub"><Phone size={10} style={{ marginRight: 2 }} /> {vehicle.driverPhone}</span>
        </div>
      </div>

      <div className="vehicle-metrics">
        {/* Fuel Indicator */}
        <div className="metric-box">
          <span className="metric-label">{vehicle.fuelType}</span>
          {getFuelIcon(vehicle.fuelType, vehicle.fuelLevel)}
        </div>

        {/* Deliveries Count */}
        <div className="metric-box">
          <span className="metric-label">Entregas</span>
          <span className="metric-value">
            {completedCount} / {totalCount}
          </span>
        </div>
      </div>

      {/* Capacity Progression */}
      <div className="capacity-container">
        <div className="capacity-header">
          <span className="capacity-label">Capacidade de Carga</span>
          <span className="capacity-value">{vehicle.capacityWeight} ({vehicle.capacityUsed}%)</span>
        </div>
        <div className="capacity-bar-bg">
          <div 
            className="capacity-bar-fill" 
            style={{ 
              width: `${vehicle.capacityUsed}%`,
              backgroundColor: vehicle.color,
              boxShadow: `0 0 10px ${vehicle.color}` 
            }}
          ></div>
        </div>
      </div>

      <style>{`
        .vehicle-card {
          padding: 16px;
          cursor: pointer;
          position: relative;
          border-left: 4px solid transparent;
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .vehicle-card:hover {
          border-left-color: rgba(255, 255, 255, 0.3);
          background: var(--bg-card-hover);
        }

        .vehicle-card.selected {
          border-left-color: var(--border-accent);
          background: rgba(255, 255, 255, 0.02);
          box-shadow: inset 0 0 15px rgba(255, 255, 255, 0.01), var(--glass-glow);
          border-color: rgba(255, 255, 255, 0.12);
        }

        .vehicle-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
        }

        .vehicle-header-actions {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .edit-vehicle-btn, .delete-vehicle-btn {
          background: transparent;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          padding: 4px;
          border-radius: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: var(--transition-smooth);
        }

        .vehicle-card:hover .edit-vehicle-btn,
        .vehicle-card:hover .delete-vehicle-btn {
          opacity: 1;
        }

        .edit-vehicle-btn:hover {
          color: var(--primary-cyan, #00f2fe);
          background: rgba(0, 242, 254, 0.1);
        }

        .delete-vehicle-btn:hover {
          color: var(--status-delayed, #ef4444);
          background: rgba(239, 68, 68, 0.1);
        }

        .vehicle-name {
          font-size: 15px;
          font-weight: 700;
          color: #fff;
        }

        .vehicle-sub {
          font-size: 11px;
          color: var(--text-secondary);
          display: block;
          margin-top: 1px;
        }

        .driver-info {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 8px 10px;
          background: rgba(255, 255, 255, 0.02);
          border-radius: 8px;
          border: 1px solid rgba(255, 255, 255, 0.03);
        }

        .driver-avatar {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 11px;
          font-weight: 700;
        }

        .driver-details {
          display: flex;
          flex-direction: column;
        }

        .driver-name {
          font-size: 12px;
          font-weight: 600;
          color: #fff;
        }

        .driver-sub {
          font-size: 10px;
          color: var(--text-muted);
          display: flex;
          align-items: center;
        }

        .vehicle-metrics {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }

        .metric-box {
          background: rgba(255, 255, 255, 0.01);
          border: 1px solid rgba(255, 255, 255, 0.02);
          border-radius: 8px;
          padding: 6px 10px;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .metric-label {
          font-size: 10px;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.3px;
        }

        .fuel-indicator {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 13px;
          font-weight: 600;
          color: #fff;
        }

        .fuel-icon {
          color: var(--text-secondary);
        }

        .battery-flash {
          color: #10b981;
          filter: drop-shadow(0 0 3px rgba(16, 185, 129, 0.4));
        }

        .metric-value {
          font-size: 13px;
          font-weight: 600;
          color: #fff;
        }

        .capacity-container {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .capacity-header {
          display: flex;
          justify-content: space-between;
          font-size: 10px;
        }

        .capacity-label {
          color: var(--text-secondary);
        }

        .capacity-value {
          color: var(--text-muted);
          font-weight: 500;
        }

        .capacity-bar-bg {
          height: 5px;
          background: rgba(255, 255, 255, 0.06);
          border-radius: 4px;
          overflow: hidden;
        }

        .capacity-bar-fill {
          height: 100%;
          border-radius: 4px;
          transition: width 0.5s ease-in-out;
        }
      `}</style>
    </div>
  );
}
