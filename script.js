class ComponenteMonitor {
  constructor(id) {
    this.elemento = document.getElementById(id);
  }
}

class CardHardware extends ComponenteMonitor {
  constructor(id, valorId, barraId) {
    super(id);
    this.valor = document.getElementById(valorId);
    this.barra = document.getElementById(barraId);
  }

  atualizarInterface(valor, tipo) {
    this.valor.textContent = valor;

    const num = parseFloat(valor);
    this.barra.style.width = tipo === 'ram'
      ? (num / 16 * 100) + '%'
      : num + '%';

    this.elemento.classList.remove('alerta-critico');
    if ((tipo === 'cpu' && num > 90) || (tipo === 'temperatura' && num > 75)) {
      this.elemento.classList.add('alerta-critico');
    }
  }
}

// Instâncias dos cards
const cpu = new CardHardware('cpu-card', 'cpu', 'cpu-bar');
const ram = new CardHardware('ram-card', 'ram', 'ram-bar');
const temp = new CardHardware('temp-card', 'temperatura', 'temp-bar');

// Gráfico de CPU
let labels = [];
let dadosCPU = [];

const ctx = document.getElementById('grafico').getContext('2d');
const chart = new Chart(ctx, {
  type: 'line',
  data: {
    labels: labels,
    datasets: [{
      label: 'CPU (%)',
      data: dadosCPU,
      borderColor: '#6b7280',
      backgroundColor: 'rgba(107,114,128,0.2)',
      tension: 0.3
    }]
  },
  options: {
    responsive: true,
    plugins: { legend: { display: false } },
    scales: { y: { beginAtZero: true, max: 100 } }
  }
});

// Atualização da interface
async function atualizar() {
  const res = await fetch('/api/status');
  const data = await res.json();

  cpu.atualizarInterface(data.cpu + '%', 'cpu');
  ram.atualizarInterface(data.ram + ' GB', 'ram');
  temp.atualizarInterface(data.temperatura + '°C', 'temperatura');

  // Atualiza gráfico
  labels.push(new Date().toLocaleTimeString());
  dadosCPU.push(data.cpu);
  if (labels.length > 10) {
    labels.shift();
    dadosCPU.shift();
  }
  chart.update();
}

// Atualiza imediatamente e a cada 2s
atualizar();
setInterval(atualizar, 2000);