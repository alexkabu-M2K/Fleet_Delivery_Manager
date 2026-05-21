import React, { useState, useEffect } from 'react';
import { initialVehicles } from './data/mockData';
import DashboardStats from './components/DashboardStats';
import VehicleCard from './components/VehicleCard';
import RouteList from './components/RouteList';
import InteractiveMap from './components/InteractiveMap';
import AddDeliveryModal from './components/AddDeliveryModal';
import AddVehicleModal from './components/AddVehicleModal';
import EditVehicleModal from './components/EditVehicleModal';
import { Truck, Clock, ShieldCheck, Map, ListTodo } from 'lucide-react';
import './App.css';

export default function App() {
  const [vehicles, setVehicles] = useState(() => {
    const saved = localStorage.getItem('fleet_vehicles');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse saved vehicles, using default.", e);
      }
    }
    return initialVehicles;
  });

  const [selectedVehicleId, setSelectedVehicleId] = useState(1);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isAddVehicleModalOpen, setIsAddVehicleModalOpen] = useState(false);
  const [editingVehicle, setEditingVehicle] = useState(null);
  const [currentTime, setCurrentTime] = useState('');
  const [activeTab, setActiveTab] = useState('map');

  const handleAddVehicle = (newVehicleData) => {
    const newVehicleId = vehicles.length > 0 ? Math.max(...vehicles.map(v => v.id)) + 1 : 1;
    
    const newVehicle = {
      id: newVehicleId,
      name: newVehicleData.name,
      type: newVehicleData.type,
      model: newVehicleData.model,
      driver: newVehicleData.driver,
      driverAvatar: newVehicleData.driverAvatar,
      driverPhone: newVehicleData.driverPhone,
      status: 'Disponível',
      fuelType: newVehicleData.fuelType,
      fuelLevel: 100,
      capacityUsed: 0,
      capacityWeight: `0 / ${newVehicleData.maxCapacity} kg`,
      maxCapacity: newVehicleData.maxCapacity,
      color: newVehicleData.color,
      accentColor: `${newVehicleData.color}22`,
      icon: newVehicleData.type.toLowerCase().includes('moto') 
        ? 'motorcycle' 
        : (newVehicleData.type.toLowerCase().match(/(hatch|sedã|carro|pickup)/) ? 'car' : 'truck'),
      routePath: [
        { id: `s${newVehicleId}-depot`, label: "Depósito Central", x: 150, y: 220, isDepot: true }
      ],
      stops: [
        { id: `s${newVehicleId}-depot`, title: "Centro Logístico (Origem)", address: "Av. Paulista, 1000", status: "Entregue", type: "depot", weight: 0 }
      ]
    };

    setVehicles(prev => [...prev, newVehicle]);
    setSelectedVehicleId(newVehicleId); // Select new vehicle automatically
  };

  const handleDeleteVehicle = (vehicleId) => {
    if (window.confirm("Deseja realmente remover este veículo e todas as suas rotas?")) {
      setVehicles(prev => {
        const filtered = prev.filter(v => v.id !== vehicleId);
        if (selectedVehicleId === vehicleId) {
          if (filtered.length > 0) {
            setSelectedVehicleId(filtered[0].id);
          } else {
            setSelectedVehicleId(null);
          }
        }
        return filtered;
      });
    }
  };

  const handleUpdateVehicle = (vehicleId, updatedData) => {
    setVehicles(prevVehicles => {
      return prevVehicles.map(v => {
        if (v.id !== vehicleId) return v;

        // Preserva paradas e rota intocadas
        const updatedStops = v.stops || [];
        const deliveryStops = updatedStops.filter(s => s.type === 'delivery');
        const activeWeight = deliveryStops
          .filter(s => s.status !== 'Entregue')
          .reduce((sum, s) => sum + (s.weight || 0), 0);

        const maxCapacity = Number(updatedData.maxCapacity) || v.maxCapacity || 1000;
        const capacityPercent = Math.min(100, Math.round((activeWeight / maxCapacity) * 100));

        // Iniciais do motorista
        const names = updatedData.driver.trim().split(' ');
        const initials = names.length > 1 
          ? (names[0][0] + names[names.length - 1][0]).toUpperCase()
          : names[0].substring(0, 2).toUpperCase();

        return {
          ...v,
          name: updatedData.name,
          type: updatedData.type,
          model: updatedData.model,
          driver: updatedData.driver,
          driverAvatar: initials,
          driverPhone: updatedData.driverPhone,
          fuelType: updatedData.fuelType,
          maxCapacity: maxCapacity,
          color: updatedData.color,
          accentColor: `${updatedData.color}22`,
          capacityUsed: capacityPercent,
          capacityWeight: `${activeWeight} / ${maxCapacity} kg`,
          icon: updatedData.type.toLowerCase().includes('moto') 
            ? 'motorcycle' 
            : (updatedData.type.toLowerCase().match(/(hatch|sedã|carro|pickup)/) ? 'car' : 'truck')
        };
      });
    });
  };

  // Save state on change
  useEffect(() => {
    localStorage.setItem('fleet_vehicles', JSON.stringify(vehicles));
  }, [vehicles]);

  // Clock Update
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  const selectedVehicle = vehicles.find(v => v.id === selectedVehicleId);

  const pendingDeliveriesCount = vehicles.reduce((sum, v) => 
    sum + v.stops.filter(s => s.type === 'delivery' && s.status !== 'Entregue').length, 0
  );

  // Recalculates vehicle capacity percentage & overall status based on its current stops
  const recalculateVehicleMetrics = (stops, vehicleId, originalVehicle) => {
    const deliveryStops = stops.filter(s => s.type === 'delivery');
    const totalDeliveries = deliveryStops.length;
    const completedDeliveries = deliveryStops.filter(s => s.status === 'Entregue').length;
    const inTransitDeliveries = deliveryStops.filter(s => s.status === 'Em Trânsito').length;

    // Determine status
    let status = originalVehicle.status;
    if (originalVehicle.status !== 'Manutenção') {
      if (inTransitDeliveries > 0) {
        status = 'Em Rota';
      } else if (totalDeliveries === 0 || completedDeliveries === totalDeliveries) {
        status = 'Disponível';
      } else {
        status = 'Em Rota'; // Default if there are pending stops
      }
    }

    // Determine capacity (total weight of pending/transit items)
    const activeWeight = deliveryStops
      .filter(s => s.status !== 'Entregue')
      .reduce((sum, s) => sum + (s.weight || 0), 0);

    // Max capacity mapping based on vehicle model
    const maxCapacity = originalVehicle.maxCapacity || (vehicleId === 1 ? 800 : vehicleId === 2 ? 4000 : 20);
    const capacityPercent = Math.min(100, Math.round((activeWeight / maxCapacity) * 100));

    return {
      status,
      capacityUsed: capacityPercent,
      capacityWeight: `${activeWeight} / ${maxCapacity} kg`
    };
  };

  // Callback to update stop status
  const handleUpdateStatus = (vehicleId, stopId, newStatus) => {
    setVehicles(prevVehicles => {
      return prevVehicles.map(v => {
        if (v.id !== vehicleId) return v;

        const updatedStops = v.stops.map(s => {
          if (s.id !== stopId) return s;
          return { ...s, status: newStatus };
        });

        const metrics = recalculateVehicleMetrics(updatedStops, vehicleId, v);

        return {
          ...v,
          stops: updatedStops,
          ...metrics
        };
      });
    });
  };

  // Callback to delete a stop
  const handleDeleteStop = (vehicleId, stopId) => {
    setVehicles(prevVehicles => {
      return prevVehicles.map(v => {
        if (v.id !== vehicleId) return v;

        const updatedStops = v.stops.filter(s => s.id !== stopId);
        const updatedRoutePath = v.routePath.filter(p => p.id !== stopId);
        
        const metrics = recalculateVehicleMetrics(updatedStops, vehicleId, v);

        return {
          ...v,
          stops: updatedStops,
          routePath: updatedRoutePath,
          ...metrics
        };
      });
    });
  };

  // Callback to add a new stop
  const handleAddStop = (vehicleId, newStopData) => {
    const newStopId = `s${vehicleId}-${Date.now()}`;
    
    // Generate logical random coordinates within reasonable SVG bounds
    const rx = Math.floor(Math.random() * 380) + 100; // x range [100, 480]
    const ry = Math.floor(Math.random() * 280) + 80;  // y range [80, 360]

    setVehicles(prevVehicles => {
      return prevVehicles.map(v => {
        if (v.id !== vehicleId) return v;

        const newStop = {
          id: newStopId,
          title: newStopData.title,
          address: newStopData.address,
          status: 'Pendente',
          time: newStopData.time,
          type: 'delivery',
          weight: newStopData.weight
        };

        const newPathPoint = {
          id: newStopId,
          label: newStopData.title,
          x: rx,
          y: ry,
          isDepot: false
        };

        const updatedStops = [...v.stops, newStop];
        const updatedRoutePath = [...v.routePath, newPathPoint];

        const metrics = recalculateVehicleMetrics(updatedStops, vehicleId, v);

        return {
          ...v,
          stops: updatedStops,
          routePath: updatedRoutePath,
          ...metrics
        };
      });
    });
  };

  // Quick reset to restore original data
  const handleResetData = () => {
    if (window.confirm("Deseja realmente restaurar os dados originais da frota?")) {
      setVehicles(initialVehicles);
      localStorage.removeItem('fleet_vehicles');
    }
  };

  return (
    <div className="app-container">
      {/* Header section */}
      <header className="app-header">
        <div className="app-logo">
          <img 
            src="/logo.png" 
            alt="Logo Sistema de Controle de Frota" 
            className="app-logo-img"
          />
          <div className="logo-text">
            <h1>Sistema de Controle de Frota</h1>
            <p>Roteamento e Logística Integrada</p>
          </div>
        </div>

        <div className="header-actions">
          <span className="header-time">
            <Clock size={15} style={{ color: 'var(--primary-cyan)' }} />
            <span>{currentTime || 'Carregando...'}</span>
          </span>
          <button 
            className="btn-glass reset-btn" 
            onClick={handleResetData}
            title="Restaurar dados originais"
          >
            Resetar
          </button>
        </div>
      </header>

      {/* General Stats Dashboard component */}
      <DashboardStats vehicles={vehicles} />

      {/* Main Grid Dashboard layout */}
      <div className={`dashboard-grid active-tab-${activeTab}`}>
        {/* Left column sidebar for vehicles */}
        <aside className="sidebar">
          <div className="sidebar-header">
            <h3 className="section-title">Nossa Frota</h3>
            <div className="sidebar-header-actions">
              <span className="vehicle-count-badge">{vehicles.length} Veículos</span>
              <button 
                className="add-vehicle-btn-sm" 
                onClick={() => setIsAddVehicleModalOpen(true)}
                title="Cadastrar Veículo"
              >
                +
              </button>
            </div>
          </div>

          <div className="vehicle-list">
            {vehicles.length === 0 ? (
              <div className="glass-panel no-vehicles-state">
                Nenhum veículo cadastrado. Clique no "+" acima para adicionar.
              </div>
            ) : (
              vehicles.map((v) => (
                <VehicleCard
                  key={v.id}
                  vehicle={v}
                  isSelected={selectedVehicleId === v.id}
                  onClick={() => setSelectedVehicleId(v.id)}
                  onDeleteVehicle={handleDeleteVehicle}
                  onEditVehicle={(veh) => setEditingVehicle(veh)}
                />
              ))
            )}
          </div>

          {/* Quick operations status */}
          <div className="glass-panel system-health-card">
            <div className="health-header">
              <ShieldCheck size={18} color="var(--status-delivered)" />
              <h4>Status do Sistema</h4>
            </div>
            <p className="health-desc">Todos os rastreadores operacionais. Canal de comunicação seguro ativo.</p>
            <div className="health-signal">
              <span className="ping-dot"></span>
              <span>Conexão ativa</span>
            </div>
          </div>
        </aside>

        {/* Central main routing dashboard */}
        <main className="main-content">
          <div className="center-grid">
            {/* Interactive SVG Routing Map */}
            <InteractiveMap 
              vehicles={vehicles}
              selectedVehicleId={selectedVehicleId}
              onSelectVehicle={setSelectedVehicleId}
            />

            {/* Delivery Timeline checklist and routing */}
            <RouteList
              vehicle={selectedVehicle}
              onUpdateStatus={handleUpdateStatus}
              onDeleteStop={handleDeleteStop}
              onOpenAddModal={() => setIsAddModalOpen(true)}
            />
          </div>
        </main>
      </div>

      {/* Footer Branding */}
      <footer className="app-footer">
        <p>© 2026 • Desenvolvido por <span className="dev-brand">M2K Mobile Systems</span>. Todos os direitos reservados.</p>
      </footer>

      {/* Modal to add new dispatch items */}
      <AddDeliveryModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        vehicles={vehicles}
        defaultVehicleId={selectedVehicleId}
        onAddStop={handleAddStop}
      />

      {/* Modal to register new vehicles */}
      <AddVehicleModal
        isOpen={isAddVehicleModalOpen}
        onClose={() => setIsAddVehicleModalOpen(false)}
        onAddVehicle={handleAddVehicle}
      />

      {/* Modal to edit existing vehicles */}
      <EditVehicleModal
        isOpen={!!editingVehicle}
        onClose={() => setEditingVehicle(null)}
        vehicle={editingVehicle}
        onUpdateVehicle={handleUpdateVehicle}
      />

      {/* Bottom Navigation Tab Bar for mobile */}
      <nav className="mobile-tab-bar">
        <button 
          className={`tab-btn ${activeTab === 'fleet' ? 'active' : ''}`}
          onClick={() => setActiveTab('fleet')}
        >
          <div className="tab-icon-container">
            <Truck size={20} />
            <span className="tab-badge">{vehicles.length}</span>
          </div>
          <span className="tab-label">Frota</span>
        </button>

        <button 
          className={`tab-btn ${activeTab === 'map' ? 'active' : ''}`}
          onClick={() => setActiveTab('map')}
        >
          <div className="tab-icon-container">
            <Map size={20} />
          </div>
          <span className="tab-label">Mapa</span>
        </button>

        <button 
          className={`tab-btn ${activeTab === 'routes' ? 'active' : ''}`}
          onClick={() => setActiveTab('routes')}
        >
          <div className="tab-icon-container">
            <ListTodo size={20} />
            {pendingDeliveriesCount > 0 && (
              <span className="tab-badge warning-badge">{pendingDeliveriesCount}</span>
            )}
          </div>
          <span className="tab-label">Paradas</span>
        </button>
      </nav>

      <style>{`
        .header-actions {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .reset-btn {
          font-size: 11px;
          padding: 6px 12px;
          color: var(--text-secondary);
        }

        .reset-btn:hover {
          color: var(--status-delayed);
          border-color: rgba(239, 68, 68, 0.3);
          background: rgba(239, 68, 68, 0.05);
        }

        .sidebar-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-bottom: 4px;
        }

        .sidebar-header-actions {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .add-vehicle-btn-sm {
          background: linear-gradient(135deg, var(--primary-cyan) 0%, var(--primary-purple) 100%);
          border: none;
          color: var(--bg-primary);
          width: 22px;
          height: 22px;
          border-radius: 50%;
          font-size: 14px;
          font-weight: 800;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: var(--transition-smooth);
        }

        .add-vehicle-btn-sm:hover {
          transform: scale(1.1);
          box-shadow: 0 0 10px var(--primary-cyan);
        }

        .section-title {
          font-size: 15px;
          font-weight: 700;
          letter-spacing: -0.2px;
          color: #fff;
        }

        .vehicle-count-badge {
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid var(--glass-border);
          font-size: 10px;
          font-weight: 600;
          padding: 3px 8px;
          border-radius: 12px;
          color: var(--text-secondary);
        }

        .vehicle-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .no-vehicles-state {
          padding: 20px 12px;
          text-align: center;
          font-size: 12px;
          color: var(--text-secondary);
        }

        /* Health system status styling */
        .system-health-card {
          padding: 16px;
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-top: auto; /* Push to bottom of sidebar if space permits */
        }

        .health-header {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .health-header h4 {
          font-size: 13px;
          font-weight: 700;
          color: #fff;
        }

        .health-desc {
          font-size: 11px;
          color: var(--text-secondary);
          line-height: 1.4;
        }

        .health-signal {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 10px;
          color: var(--status-delivered);
          font-weight: 500;
          margin-top: 4px;
        }

        .ping-dot {
          width: 6px;
          height: 6px;
          background: var(--status-delivered);
          border-radius: 50%;
          position: relative;
        }

        .ping-dot::after {
          content: '';
          position: absolute;
          width: 100%;
          height: 100%;
          background: inherit;
          border-radius: inherit;
          animation: ping 1.5s ease-out infinite;
        }

        @keyframes ping {
          100% {
            transform: scale(2.5);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}
