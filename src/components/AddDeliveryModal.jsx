import React, { useState } from 'react';
import { X, MapPin, Scale, Clock, Send } from 'lucide-react';

export default function AddDeliveryModal({ isOpen, onClose, vehicles, defaultVehicleId, onAddStop }) {
  if (!isOpen) return null;

  const [title, setTitle] = useState('');
  const [address, setAddress] = useState('');
  const [weight, setWeight] = useState('');
  const [time, setTime] = useState('');
  const [vehicleId, setVehicleId] = useState(defaultVehicleId || vehicles[0]?.id || 1);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !address) return;

    onAddStop(Number(vehicleId), {
      title,
      address,
      weight: Number(weight) || 0,
      time: time || '14:00'
    });

    // Reset fields
    setTitle('');
    setAddress('');
    setWeight('');
    setTime('');
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="glass-panel modal-card">
        <div className="modal-header">
          <h3 className="modal-title">Nova Parada de Entrega</h3>
          <button className="modal-close-btn" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          {/* Vehicle Selection */}
          <div className="form-group">
            <label className="form-label">Atribuir ao Veículo</label>
            <select
              value={vehicleId}
              onChange={(e) => setVehicleId(Number(e.target.value))}
              className="form-select"
            >
              {vehicles.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.name} ({v.driver})
                </option>
              ))}
            </select>
          </div>

          {/* Delivery Title */}
          <div className="form-group">
            <label className="form-label">Local / Cliente</label>
            <div className="input-with-icon">
              <MapPin size={16} className="input-icon" />
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ex: Farmácia Popular, Loja 05"
                required
                className="form-input"
              />
            </div>
          </div>

          {/* Delivery Address */}
          <div className="form-group">
            <label className="form-label">Endereço</label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Ex: Av. Brigadeiro Luís Antônio, 2300"
              required
              className="form-input"
            />
          </div>

          <div className="form-row">
            {/* Weight */}
            <div className="form-group flex-1">
              <label className="form-label">Carga (kg)</label>
              <div className="input-with-icon">
                <Scale size={15} className="input-icon" />
                <input
                  type="number"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  placeholder="Ex: 80"
                  min="0"
                  className="form-input"
                />
              </div>
            </div>

            {/* Time */}
            <div className="form-group flex-1">
              <label className="form-label">Horário Previsto</label>
              <div className="input-with-icon">
                <Clock size={15} className="input-icon" />
                <input
                  type="text"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  placeholder="Ex: 14:30"
                  className="form-input"
                />
              </div>
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-glass" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="btn-glass btn-primary">
              <Send size={15} /> Confirmar Parada
            </button>
          </div>
        </form>
      </div>


    </div>
  );
}
