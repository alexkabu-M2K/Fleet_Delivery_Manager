# 🚚 Sistema de Controle de Frota

> Dashboard de alta performance e fidelidade visual para roteamento, despacho e monitoramento geográfico de entregas em tempo real. Desenvolvido sob medida com a identidade visual futurista *glassmorphism* e otimizado para dispositivos móveis de última geração.

---

## ⚡ Apresentação do Projeto

O **Sistema de Controle de Frota** é um painel logístico avançado projetado para centralizar o controle de motoristas, veículos e itinerários de despacho. O sistema utiliza um mapa interativo em vetor SVG dinâmico para renderizar trajetos, andamentos e status de entregas de forma reativa e instantânea.

Projetado sob a filosofia de design *cyberpunk*, a aplicação oferece contrastes profundos, efeitos translúcidos e micro-animações interativas de alto padrão estético.

---

## 🛠️ Principais Funcionalidades

### 1. Gestão Completa de Frota e Despachos
* **Cadastro e Edição de Veículos:** Cadastro inteligente de novos veículos com suporte a carros (*Hatch, Sedã, Pickups*) e caminhões. Permite a edição completa de dados (motorista, telefone, veículo, cor e capacidade máxima de carga) com total preservação das rotas geográficas ativas e recálculo instantâneo de capacidade.
* **Propulsão Flex & Alternativa:** Integração de veículos elétricos (com monitoramento de Bateria) e a combustão (*Flex, Álcool, Gasolina, Diesel S10*).
* **Adição e Remoção de Paradas:** Despacho dinâmico de novos destinos de entrega com coordenadas geradas logicamente sobre o mapa, cálculo de peso da carga e hora prevista (ETA).
* **Controle de Status:** Atualização de andamento da entrega (*Pendente, Em Trânsito, Entregue, Atrasado*) com atualização instantânea da saúde da frota e do mapa.

### 2. Otimização Móvel de Alta Fidelidade (Samsung & Apple 2024)
A interface foi projetada para emular o comportamento ergonômico e a fluidez de aplicativos nativos modernos (iOS 17/18 e Samsung One UI 6+):
* **Navegação por Abas (Tab Bar):** Em smartphones, o layout se divide em três abas inferiores acessíveis por toques rápidos (🚚 *Frota*, 🗺️ *Mapa*, 📋 *Paradas*), com contadores dinâmicos de entregas pendentes e veículos em trânsito.
* **Bottom Sheets Deslizantes:** Modais de cadastro e edição de dados transformam-se em painéis que deslizam a partir do rodapé com cantos arredondados e puxador (*Drag Handle*) virtual, evitando que o teclado virtual do smartphone quebre o layout ou obstrua os campos de input.
* **Área de Toque Ergonômica (Touch Targets):** Pontos geográficos no mapa e ícones interativos contam com áreas de clique transparentes de **44px x 44px** (diretriz de acessibilidade do Google e Apple), permitindo interações precisas em telas de toque.
* **Carousel de KPIs:** Painéis gerais de estatísticas compactados em um contêiner horizontal rolável lateralmente por arrasto (*swipe container*) no mobile.
* **Layout Fluido para Tablets:** Layout de duas colunas balanceadas para iPads e Galaxy Tabs, mantendo a listagem de frota fixa na lateral esquerda (`280px`) e organizando o mapa de monitoramento e a timeline verticalmente à direita.

---

## 💻 Stack Tecnológica

O projeto foi construído utilizando tecnologias modernas e eficientes no ecossistema Web:
* **Core:** [React.js](https://react.dev/) v18+ (Biblioteca SPA reativa).
* **Build tool:** [Vite](https://vite.dev/) v8+ (compilações extremamente rápidas de sub-500ms com Hot Module Replacement).
* **Styling (CSS):** Vanilla CSS robusto e customizado (uso avançado de CSS Variables, Glassmorphism, Neon glow systems e Media Queries responsivas premium).
* **Ícones:** [Lucide React](https://lucide.dev/) (Biblioteca premium de ícones vetoriais).
* **Persistência de Dados:** Integração nativa com `localStorage` do navegador para preservação automática do estado de veículos, paradas e status mesmo se a página for recarregada ou fechada.

---

## 📂 Estrutura de Diretórios do Projeto

```bash
fleet-delivery-manager/
├── public/
│   ├── logo.png          # Logomarca vetorial do sistema integrada ao cabeçalho
│   ├── favicon.svg       # Ícone da aba do navegador
│   └── icons.svg         # Biblioteca de referências do SVG
├── src/
│   ├── assets/           # Ativos e imagens adicionais
│   ├── components/       # Componentes reusáveis e estruturados
│   │   ├── AddDeliveryModal.jsx  # Formulário Bottom Sheet de despacho de paradas
│   │   ├── AddVehicleModal.jsx   # Formulário Bottom Sheet de cadastro de veículos
│   │   ├── EditVehicleModal.jsx  # Formulário Bottom Sheet de alteração de veículos
│   │   ├── DashboardStats.jsx    # Módulo de KPI e taxas de conclusão (rolagem horizontal)
│   │   ├── InteractiveMap.jsx    # Mapa dinâmico SVG com rotas e toques de 44px
│   │   ├── RouteList.jsx         # Timeline vertical interativa de entregas
│   │   └── VehicleCard.jsx       # Card interativo do veículo com controles permanentes
│   ├── data/
│   │   └── mockData.js   # Dados originais de inicialização e rotas do mapa
│   ├── App.css           # Estilos base adicionais
│   ├── App.jsx           # Componente raiz, estados globais e lógica de abas mobile
│   ├── index.css         # Folha CSS global contendo o Design System e media queries responsivas
│   └── main.jsx          # Ponto de entrada de renderização do React
├── index.html            # Estrutura HTML5 básica e título de metadados
├── package.json          # Script de controle e dependências do Node.js
└── vite.config.js        # Configurações do servidor e bundles do Vite
```

---

## 🚀 Como Instalar e Rodar o Projeto

Siga os passos abaixo para rodar a aplicação localmente no seu computador:

### Pré-requisitos
Certifique-se de possuir o [Node.js](https://nodejs.org/) instalado na sua máquina.

### Passo 1: Instalar Dependências
Abra o terminal do seu sistema operacional na pasta do projeto e execute:
```powershell
npm install
```
*(Este comando instalará o React, Lucide-React e todas as bibliotecas necessárias declaradas no `package.json`).*

### Passo 2: Executar em Desenvolvimento
Para iniciar o servidor local com recarregamento rápido automático, digite:
```powershell
npm run dev
```
Acesse o link local gerado no seu navegador (normalmente [http://localhost:5173](http://localhost:5173)).

### Passo 3: Build de Produção
Para verificar a integridade da compilação, otimizar os scripts e gerar a pasta final de distribuição `dist/` estática, execute:
```powershell
npm run build
```

---

## 🔒 Direitos Autorais e Créditos

Este sistema foi totalmente personalizado e desenvolvido sob os padrões estéticos premium de 2026.

* **Desenvolvedora:** **M2K Mobile Systems**
* **Ano de Licenciamento:** **2026**
* **Todos os direitos reservados.**
