export const initialVehicles = [
  {
    id: 1,
    name: "EcoTransit Express",
    type: "Van Elétrica",
    model: "BYD e-Deliver 3",
    driver: "Carlos Silva",
    driverAvatar: "CS",
    driverPhone: "+55 (11) 98765-4321",
    status: "Em Rota", // "Em Rota", "Disponível", "Manutenção"
    fuelType: "Bateria",
    fuelLevel: 82,
    capacityUsed: 75,
    capacityWeight: "600 / 800 kg",
    color: "#00f2fe",
    accentColor: "rgba(0, 242, 254, 0.15)",
    icon: "van",
    routePath: [
      { id: "s1-1", label: "Depósito Central", x: 150, y: 220, isDepot: true },
      { id: "s1-2", label: "Supermercado Compre Bem", x: 260, y: 180, isDepot: false },
      { id: "s1-3", label: "Restaurante Gourmet", x: 380, y: 260, isDepot: false },
      { id: "s1-4", label: "Condomínio Edifício Itália", x: 480, y: 170, isDepot: false }
    ],
    stops: [
      { id: "s1-1", title: "Centro Logístico (Origem)", address: "Av. Paulista, 1000", status: "Entregue", time: "08:30", type: "depot", weight: 0 },
      { id: "s1-2", title: "Supermercado Compre Bem", address: "Rua Augusta, 450", status: "Entregue", time: "09:45", type: "delivery", weight: 250 },
      { id: "s1-3", title: "Restaurante Gourmet", address: "Rua Bela Cintra, 890", status: "Em Trânsito", time: "11:15", type: "delivery", weight: 150 },
      { id: "s1-4", title: "Edifício Itália", address: "Av. Ipiranga, 344", status: "Pendente", time: "12:30", type: "delivery", weight: 200 }
    ]
  },
  {
    id: 2,
    name: "CargoMax Cruiser",
    type: "Caminhão Médio",
    model: "Mercedes-Benz Accelo",
    driver: "Ana Souza",
    driverAvatar: "AS",
    driverPhone: "+55 (11) 97654-3210",
    status: "Disponível",
    fuelType: "Diesel S10",
    fuelLevel: 60,
    capacityUsed: 40,
    capacityWeight: "1600 / 4000 kg",
    color: "#a855f7",
    accentColor: "rgba(168, 85, 247, 0.15)",
    icon: "truck",
    routePath: [
      { id: "s2-1", label: "Depósito Central", x: 150, y: 220, isDepot: true },
      { id: "s2-2", label: "Distribuidora de Bebidas", x: 200, y: 340, isDepot: false },
      { id: "s2-3", label: "Construções Silva & Cia", x: 350, y: 390, isDepot: false },
      { id: "s2-4", label: "Fábrica Têxtil Fênix", x: 490, y: 320, isDepot: false }
    ],
    stops: [
      { id: "s2-1", title: "Centro Logístico (Origem)", address: "Av. Paulista, 1000", status: "Entregue", time: "08:00", type: "depot", weight: 0 },
      { id: "s2-2", title: "Distribuidora Bebidas Sul", address: "Av. Jabaquara, 2200", status: "Entregue", time: "09:30", type: "delivery", weight: 800 },
      { id: "s2-3", title: "Construções Silva & Cia", address: "Av. Indianópolis, 1500", status: "Entregue", time: "10:45", type: "delivery", weight: 800 },
      { id: "s2-4", title: "Fábrica Têxtil Fênix", address: "Rua das Borboletas, 102", status: "Pendente", time: "14:00", type: "delivery", weight: 400 }
    ]
  },
  {
    id: 3,
    name: "Swift Courier",
    type: "Motocicleta",
    model: "Honda Cargo 160",
    driver: "Bruno Lima",
    driverAvatar: "BL",
    driverPhone: "+55 (11) 96543-2109",
    status: "Em Rota",
    fuelType: "Gasolina",
    fuelLevel: 95,
    capacityUsed: 15,
    capacityWeight: "3 / 20 kg",
    color: "#f59e0b",
    accentColor: "rgba(245, 158, 11, 0.15)",
    icon: "motorcycle",
    routePath: [
      { id: "s3-1", label: "Depósito Central", x: 150, y: 220, isDepot: true },
      { id: "s3-2", label: "Clínica Médica", x: 80, y: 150, isDepot: false },
      { id: "s3-3", label: "Escritório de Advocacia", x: 140, y: 80, isDepot: false },
      { id: "s3-4", label: "Residencial Jardins", x: 290, y: 110, isDepot: false }
    ],
    stops: [
      { id: "s3-1", title: "Centro Logístico (Origem)", address: "Av. Paulista, 1000", status: "Entregue", time: "09:00", type: "depot", weight: 0 },
      { id: "s3-2", title: "Clínica Médica Diagnósticos", address: "Av. Rebouças, 1200", status: "Entregue", time: "09:20", type: "delivery", weight: 1 },
      { id: "s3-3", title: "Escritório de Advocacia", address: "Alameda Santos, 450", status: "Pendente", time: "10:05", type: "delivery", weight: 1 },
      { id: "s3-4", title: "Residencial Jardins", address: "Rua Estados Unidos, 1900", status: "Pendente", time: "10:40", type: "delivery", weight: 1 }
    ]
  }
];

export const initialMapBackground = {
  width: 600,
  height: 450,
  depot: { x: 150, y: 220, label: "Centro de Distribuição" },
  obstacles: [
    { x: 200, y: 100, rx: 40, ry: 25, label: "Parque do Ibirapuera" },
    { x: 380, y: 80, width: 80, height: 40, label: "Zona Comercial" },
    { x: 300, y: 300, width: 90, height: 50, label: "Zona Industrial" }
  ],
  streets: [
    // Simular algumas ruas estéticas de fundo
    { x1: 50, y1: 220, x2: 550, y2: 220 }, // Eixo Leste-Oeste (Av. Paulista)
    { x1: 150, y1: 30, x2: 150, y2: 420 }, // Eixo Norte-Sul
    { x1: 300, y1: 50, x2: 300, y2: 400 },
    { x1: 50, y1: 120, x2: 550, y2: 120 },
    { x1: 50, y1: 320, x2: 550, y2: 320 }
  ]
};
