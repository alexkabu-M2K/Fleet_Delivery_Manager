import React, { useState, useEffect } from 'react';
import { X, Truck, User, Phone, Zap, Scale, Save } from 'lucide-react';

const NEON_COLORS = [
  { name: 'Ciano', hex: '#00f2fe' },
  { name: 'Roxo', hex: '#a855f7' },
  { name: 'Laranja', hex: '#f59e0b' },
  { name: 'Esmeralda', hex: '#10b981' },
  { name: 'Rosa', hex: '#f43f5e' },
  { name: 'Índigo', hex: '#6366f1' }
];

const VEHICLE_TYPES = [
  { value: 'Van Elétrica', label: 'Van Elétrica' },
  { value: 'Van Standard', label: 'Van Standard' },
  { value: 'Furgoneta', label: 'Furgoneta Utilitária' },
  { value: 'Pickup Leve', label: 'Pickup Leve' },
  { value: 'Hatch', label: 'Hatch (Compacto)' },
  { value: 'Sedã', label: 'Sedã (Passeio)' },
  { value: 'Caminhão Médio', label: 'Caminhão Médio' },
  { value: 'Caminhão Pesado', label: 'Caminhão Pesado' },
  { value: 'Motocicleta', label: 'Motocicleta' }
];

export default function EditVehicleModal({ isOpen, onClose, vehicle, onUpdateVehicle }) {
  if (!isOpen || !vehicle) return null;

  const [name, setName] = useState('');
  const [type, setType] = useState('Van Elétrica');
  const [model, setModel] = useState('');
  const [driver, setDriver] = useState('');
  const [phone, setPhone] = useState('');
  const [fuelType, setFuelType] = useState('Bateria');
  const [maxCapacity, setMaxCapacity] = useState('1000');
  const [color, setColor] = useState('#10b981');

  // Load current vehicle data on mount/change
  useEffect(() => {
    if (vehicle) {
      setName(vehicle.name || '');
      setType(vehicle.type || 'Van Elétrica');
      setModel(vehicle.model || '');
      setDriver(vehicle.driver || '');
      setPhone(vehicle.driverPhone || '');
      setFuelType(vehicle.fuelType || 'Bateria');
      setMaxCapacity(vehicle.maxCapacity?.toString() || '1000');
      setColor(vehicle.color || '#10b981');
    }
  }, [vehicle, isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !driver || !model) return;

    onUpdateVehicle(vehicle.id, {
      name,
      type,
      model,
      driver,
      driverPhone: phone || '+55 (11) 99999-9999',
      fuelType,
      maxCapacity: Number(maxCapacity) || 1000,
      color
    });

    onClose();
  };

  // Auto-adjust fuel type based on vehicle type choice
  const handleTypeChange = (selectedType) => {
    setType(selectedType);
    if (selectedType.includes('Elétrica')) {
      setFuelType('Bateria');
    } else if (selectedType.includes('Caminhão')) {
      setFuelType('Diesel S10');
    } else if (selectedType === 'Hatch' || selectedType === 'Sedã' || selectedType === 'Pickup Leve') {
      setFuelType('Flex');
    } else if (selectedType === 'Furgoneta' || selectedType === 'Van Standard') {
      setFuelType('Gasolina');
    } else {
      setFuelType('Gasolina');
    }
  };

  return (
    <div className="modal-overlay">
      <div className="glass-panel modal-card">
        <div className="modal-header">
          <h3 className="modal-title">Editar Cadastro de Veículo</h3>
          <button className="modal-close-btn" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-row">
            {/* Driver Name */}
            <div className="form-group flex-1">
              <label className="form-label">Nome do Motorista</label>
              <div className="input-with-icon">
                <User size={15} className="input-icon" />
                <input
                  type="text"
                  value={driver}
                  onChange={(e) => setDriver(e.target.value)}
                  placeholder="Ex: Lucas Oliveira"
                  required
                  className="form-input"
                />
              </div>
            </div>

            {/* Driver Phone */}
            <div className="form-group flex-1">
              <label className="form-label">Telefone de Contato</label>
              <div className="input-with-icon">
                <Phone size={15} className="input-icon" />
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Ex: (11) 91111-2222"
                  className="form-input"
                />
              </div>
            </div>
          </div>

          <div className="form-row">
            {/* Vehicle Nickname */}
            <div className="form-group flex-1">
              <label className="form-label">Identificação do Veículo</label>
              <div className="input-with-icon">
                <Truck size={15} className="input-icon" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex: Swift Van 04"
                  required
                  className="form-input"
                />
              </div>
            </div>

            {/* Vehicle Model */}
            <div className="form-group flex-1">
              <label className="form-label">Modelo do Veículo</label>
              <input
                type="text"
                value={model}
                onChange={(e) => setModel(e.target.value)}
                placeholder="Ex: Renault Master"
                required
                className="form-input"
              />
            </div>
          </div>

          <div className="form-row">
            {/* Vehicle Type */}
            <div className="form-group flex-1">
              <label className="form-label">Tipo de Veículo</label>
              <select
                value={type}
                onChange={(e) => handleTypeChange(e.target.value)}
                className="form-select"
              >
                {VEHICLE_TYPES.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Fuel Type */}
            <div className="form-group flex-1">
              <label className="form-label">Tipo de Combustível</label>
              <select
                value={fuelType}
                onChange={(e) => setFuelType(e.target.value)}
                className="form-select"
              >
                <option value="Flex">Flex (Álcool/Gasolina)</option>
                <option value="Gasolina">Gasolina</option>
                <option value="Álcool">Álcool</option>
                <option value="Diesel S10">Diesel S10</option>
                <option value="Bateria">Bateria / Elétrico</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            {/* Max Capacity */}
            <div className="form-group flex-1">
              <label className="form-label">Capacidade Máxima (kg)</label>
              <div className="input-with-icon">
                <Scale size={15} className="input-icon" />
                <input
                  type="number"
                  value={maxCapacity}
                  onChange={(e) => setMaxCapacity(e.target.value)}
                  placeholder="Ex: 1000"
                  min="1"
                  required
                  className="form-input"
                />
              </div>
            </div>

            {/* Route color on map */}
            <div className="form-group flex-1">
              <label className="form-label">Cor da Rota no Mapa</label>
              <div className="color-selector-grid">
                {NEON_COLORS.map((c) => (
                  <button
                    key={c.hex}
                    type="button"
                    className={`color-dot ${color === c.hex ? 'active' : ''}`}
                    style={{ backgroundColor: c.hex }}
                    onClick={() => setColor(c.hex)}
                    title={c.name}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-glass" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="btn-glass btn-primary">
              <Save size={15} /> Salvar Alterações
            </button>
          </div>
        </form>
      </div>

      <style>{`
        .color-selector-grid {
          display: flex;
          gap: 8px;
          align-items: center;
          height: 38px;
        }

        .color-dot {
          width: 22px;
          height: 22px;
          border-radius: 50%;
          border: 2px solid transparent;
          cursor: pointer;
          transition: var(--transition-smooth);
        }

        .color-dot:hover {
          transform: scale(1.15);
        }

        .color-dot.active {
          border-color: #fff;
          box-shadow: 0 0 10px inherit;
          transform: scale(1.2);
        }
      `}</style>
    </div>
  );
}
