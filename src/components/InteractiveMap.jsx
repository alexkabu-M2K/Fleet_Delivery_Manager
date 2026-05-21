import React, { useState } from 'react';
import { Home, MapPin, Truck, ShieldAlert } from 'lucide-react';
import { initialMapBackground } from '../data/mockData';

export default function InteractiveMap({ vehicles, selectedVehicleId, onSelectVehicle }) {
  const [hoveredStop, setHoveredStop] = useState(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });

  // Get active positions for the 3 vehicles
  const getVehiclePosition = (vehicle) => {
    const stops = vehicle.stops || [];
    // Active position is the first non-delivered stop.
    // If all are delivered, it's at the last stop or depot.
    const firstActiveIndex = stops.findIndex(s => s.status !== 'Entregue');
    
    if (firstActiveIndex === -1) {
      // All delivered, vehicle is at the last stop (or depot)
      const lastStop = vehicle.routePath[vehicle.routePath.length - 1];
      return lastStop || initialMapBackground.depot;
    }
    
    // Otherwise it is at the active stop
    return vehicle.routePath[firstActiveIndex] || initialMapBackground.depot;
  };

  const handleMouseMove = (e) => {
    const bounds = e.currentTarget.getBoundingClientRect();
    setTooltipPos({
      x: e.clientX - bounds.left + 15,
      y: e.clientY - bounds.top + 15
    });
  };

  return (
    <div className="glass-panel map-panel">
      <div className="map-header">
        <h3 className="map-title">Monitoramento de Frota em Tempo Real</h3>
        <div className="map-legend">
          <div className="legend-item">
            <span className="legend-dot" style={{ backgroundColor: '#00f2fe' }}></span>
            <span>EcoTransit (Van)</span>
          </div>
          <div className="legend-item">
            <span className="legend-dot" style={{ backgroundColor: '#a855f7' }}></span>
            <span>CargoMax (Caminhão)</span>
          </div>
          <div className="legend-item">
            <span className="legend-dot" style={{ backgroundColor: '#f59e0b' }}></span>
            <span>Swift (Moto)</span>
          </div>
        </div>
      </div>

      <div className="map-svg-container" onMouseMove={handleMouseMove}>
        <svg 
          viewBox={`0 0 ${initialMapBackground.width} ${initialMapBackground.height}`}
          className="map-svg"
          onClick={() => setHoveredStop(null)}
        >
          {/* Grid Background */}
          <defs>
            <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
              <path d="M 30 0 L 0 0 0 30" fill="none" stroke="rgba(255, 255, 255, 0.02)" strokeWidth="1" />
            </pattern>
            <radialGradient id="depot-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#00f2fe" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#00f2fe" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />

          {/* Geographical / Area Obstacles */}
          {initialMapBackground.obstacles.map((obs, idx) => (
            <g key={idx} className="map-area">
              {obs.rx ? (
                <ellipse 
                  cx={obs.x} cy={obs.y} rx={obs.rx} ry={obs.ry} 
                  fill="rgba(16, 185, 129, 0.03)" 
                  stroke="rgba(16, 185, 129, 0.08)" 
                  strokeWidth="1.5" 
                />
              ) : (
                <rect 
                  x={obs.x} y={obs.y} width={obs.width} height={obs.height} rx="8"
                  fill="rgba(255, 255, 255, 0.02)" 
                  stroke="rgba(255, 255, 255, 0.04)" 
                  strokeWidth="1.5" 
                />
              )}
              <text 
                x={obs.x + (obs.width ? obs.width / 2 : 0)} 
                y={obs.y + (obs.height ? obs.height / 2 : 0) + 4} 
                className="map-area-text"
                textAnchor="middle"
              >
                {obs.label}
              </text>
            </g>
          ))}

          {/* Streets Network Background */}
          {initialMapBackground.streets.map((street, idx) => (
            <line 
              key={idx} 
              x1={street.x1} y1={street.y1} 
              x2={street.x2} y2={street.y2} 
              stroke="rgba(255, 255, 255, 0.04)" 
              strokeWidth="4" 
              strokeLinecap="round"
            />
          ))}

          {/* Depot Center Glow & Symbol */}
          <circle 
            cx={initialMapBackground.depot.x} 
            cy={initialMapBackground.depot.y} 
            r="35" 
            fill="url(#depot-glow)" 
          />
          <circle 
            cx={initialMapBackground.depot.x} 
            cy={initialMapBackground.depot.y} 
            r="8" 
            fill="#1e293b" 
            stroke="#00f2fe" 
            strokeWidth="2" 
            className="pulse-node"
            style={{ '--color-rgb': '0, 242, 254' }}
          />

          {/* Render Route Paths */}
          {vehicles.map((v) => {
            const isSel = selectedVehicleId === v.id;
            const points = v.routePath || [];
            if (points.length < 2) return null;

            // Assemble path points into a SVG polyline string
            const pathStr = points.map(p => `${p.x},${p.y}`).join(' ');

            return (
              <g key={v.id} onClick={() => onSelectVehicle(v.id)} style={{ cursor: 'pointer' }}>
                {/* Background fat glowing line for selection */}
                <polyline 
                  points={pathStr} 
                  fill="none" 
                  stroke={v.color} 
                  strokeWidth={isSel ? "6" : "2"} 
                  strokeOpacity={isSel ? "0.2" : "0.08"} 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                  style={{ transition: 'all 0.3s' }}
                />
                
                {/* Animated active path dots overlay */}
                <polyline 
                  points={pathStr} 
                  fill="none" 
                  stroke={v.color} 
                  strokeWidth={isSel ? "3" : "1.5"} 
                  strokeOpacity={isSel ? "0.8" : "0.4"} 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  className={v.status === 'Em Rota' ? 'animated-route' : ''}
                />
              </g>
            );
          })}

          {/* Render Route Stops (Nodes) */}
          {vehicles.map((v) => {
            const isSel = selectedVehicleId === v.id;
            const points = v.routePath || [];

            return points.map((p, idx) => {
              if (p.isDepot) return null; // Depot rendered separately

              // Get status for this specific stop from the vehicle stops array
              const matchingStop = v.stops?.find(s => s.id === p.id);
              const status = matchingStop ? matchingStop.status : 'Pendente';
              
              // Color based on status
              let nodeColor = v.color;
              let isPulse = status === 'Em Trânsito' || status === 'Atrasado';
              
              if (status === 'Entregue') {
                nodeColor = '#10b981';
              } else if (status === 'Atrasado') {
                nodeColor = '#ef4444';
              }

              return (
                <g 
                  key={p.id} 
                  onMouseEnter={() => setHoveredStop({ stop: p, status, vehicle: v, stopDetails: matchingStop })}
                  onMouseLeave={() => setHoveredStop(null)}
                  style={{ cursor: 'pointer' }}
                >
                  {/* Outer pulse ring */}
                  {isPulse && (
                    <circle 
                      cx={p.x} cy={p.y} 
                      r="12" 
                      fill="none" 
                      stroke={nodeColor} 
                      strokeWidth="2" 
                      className="pulse-node"
                      style={{ '--color-rgb': status === 'Atrasado' ? '239, 68, 68' : v.id === 1 ? '0, 242, 254' : v.id === 2 ? '168, 85, 247' : '245, 158, 11' }}
                    />
                  )}

                  {/* Core Circle */}
                  <circle 
                    cx={p.x} cy={p.y} 
                    r={isSel ? "7" : "5.5"} 
                    fill={status === 'Entregue' ? 'none' : '#0f172a'} 
                    stroke={nodeColor} 
                    strokeWidth="2.5" 
                    style={{ transition: 'all 0.2s' }}
                  />

                  {status === 'Entregue' && (
                    <circle 
                      cx={p.x} cy={p.y} 
                      r={isSel ? "4" : "3"} 
                      fill="#10b981" 
                    />
                  )}

                  {/* Invisible ergonomic 44px touch target */}
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r="22"
                    fill="transparent"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectVehicle(v.id);
                      if (hoveredStop && hoveredStop.stop.id === p.id) {
                        setHoveredStop(null);
                      } else {
                        const svgRect = e.currentTarget.ownerSVGElement.getBoundingClientRect();
                        const clientX = e.clientX || (e.touches && e.touches[0].clientX);
                        const clientY = e.clientY || (e.touches && e.touches[0].clientY);
                        if (clientX && clientY) {
                          setTooltipPos({
                            x: clientX - svgRect.left + 15,
                            y: clientY - svgRect.top + 15
                          });
                        } else {
                          setTooltipPos({
                            x: p.x + 15,
                            y: p.y + 15
                          });
                        }
                        setHoveredStop({ stop: p, status, vehicle: v, stopDetails: matchingStop });
                      }
                    }}
                  />
                </g>
              );
            });
          })}

          {/* Render Active Vehicle Icons (Pulsing glowing points) */}
          {vehicles.map((v) => {
            const pos = getVehiclePosition(v);
            const isSel = selectedVehicleId === v.id;

            return (
              <g 
                key={`veh-${v.id}`} 
                onClick={() => onSelectVehicle(v.id)}
                style={{ cursor: 'pointer' }}
              >
                {/* Glow Ring */}
                <circle 
                  cx={pos.x} cy={pos.y} 
                  r="18" 
                  fill="none" 
                  stroke={v.color} 
                  strokeWidth="1.5" 
                  strokeOpacity="0.4"
                  className="pulse-node"
                  style={{ '--color-rgb': v.id === 1 ? '0, 242, 254' : v.id === 2 ? '168, 85, 247' : '245, 158, 11' }}
                />

                {/* Base Card */}
                <circle 
                  cx={pos.x} cy={pos.y} 
                  r="11" 
                  fill={v.color} 
                  style={{ filter: `drop-shadow(0 0 8px ${v.color})` }}
                />

                {/* Tiny inside symbol (white circle or dot) */}
                <circle 
                  cx={pos.x} cy={pos.y} 
                  r="4" 
                  fill="#000" 
                />

                {/* Invisible ergonomic 44px touch target */}
                <circle 
                  cx={pos.x} 
                  cy={pos.y} 
                  r="22" 
                  fill="transparent" 
                />
              </g>
            );
          })}
        </svg>

        {/* Hover Tooltip */}
        {hoveredStop && (
          <div 
            className="map-tooltip"
            style={{ 
              left: tooltipPos.x, 
              top: tooltipPos.y,
              borderLeft: `4px solid ${hoveredStop.vehicle.color}`
            }}
          >
            <div className="map-tooltip-title">{hoveredStop.stop.label}</div>
            <div className="map-tooltip-desc">{hoveredStop.stopDetails?.address}</div>
            <div className="tooltip-meta">
              <span className="tooltip-badge-veh" style={{ backgroundColor: `${hoveredStop.vehicle.color}15`, color: hoveredStop.vehicle.color }}>
                {hoveredStop.vehicle.driver}
              </span>
              <span className={`badge badge-sm ${hoveredStop.status.toLowerCase().replace('â', 'a')}`}>
                {hoveredStop.status}
              </span>
            </div>
            {hoveredStop.stopDetails?.weight > 0 && (
              <div className="tooltip-extra">Carga: {hoveredStop.stopDetails.weight} kg • ETA: {hoveredStop.stopDetails.time}</div>
            )}
          </div>
        )}
      </div>

      <style>{`
        .map-panel {
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .map-header {
          display: flex;
          flex-direction: column;
          gap: 8px;
          justify-content: space-between;
        }

        @media (min-width: 640px) {
          .map-header {
            flex-direction: row;
            align-items: center;
          }
        }

        .map-title {
          font-size: 16px;
          font-weight: 700;
          color: #fff;
        }

        .map-legend {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }

        .legend-item {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 11px;
          color: var(--text-secondary);
        }

        .legend-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
        }

        .map-svg-container {
          position: relative;
          width: 100%;
          background: #090f1d;
          border-radius: 12px;
          border: 1px solid var(--glass-border);
          overflow: hidden;
        }

        .map-svg {
          width: 100%;
          height: auto;
          display: block;
        }

        .map-area-text {
          fill: var(--text-muted);
          font-size: 8px;
          font-weight: 500;
          letter-spacing: 0.5px;
          pointer-events: none;
        }

        .tooltip-meta {
          display: flex;
          gap: 6px;
          align-items: center;
          margin-top: 4px;
        }

        .tooltip-badge-veh {
          font-size: 10px;
          font-weight: 600;
          padding: 2px 6px;
          border-radius: 4px;
        }

        .tooltip-extra {
          font-size: 9px;
          color: var(--text-muted);
          margin-top: 2px;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
          padding-top: 4px;
        }
      `}</style>
    </div>
  );
}
