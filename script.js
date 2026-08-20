let spinning = false;

// Função para ativar/desativar a animação do ímã
function toggleInduction() {
  const magnet = document.getElementById('magnet');
  const bulb = document.getElementById('bulb');
  const readout = document.getElementById('readout');
  
  spinning = !spinning;

  if (spinning) {
    magnet.style.transition = 'transform 1.2s linear';
    magnet.style.animation = 'orbit 1.2s linear infinite';
    bulb.style.fill = '#4FD1C5';
    readout.textContent = 'Corrente induzida: 2,4 A — campo magnético variando';
  } else {
    magnet.style.animation = 'none';
    bulb.style.fill = '#122A3D';
    readout.textContent = 'Corrente induzida: 0,0 A — ímã parado, sem variação de fluxo';
  }
}

// Função para calcular a energia potencial gravitacional
function updateCalc() {
  const mass = Number(document.getElementById('massSlider').value);
  const height = Number(document.getElementById('heightSlider').value);
  const g = 9.8;
  const ep = mass * g * height; // valor em Joules

  document.getElementById('massVal').textContent = mass.toLocaleString('pt-BR');
  document.getElementById('heightVal').textContent = height;

  let outText, note;
  if (ep >= 1e6) {
    outText = (ep / 1e6).toLocaleString('pt-BR', { maximumFractionDigits: 2 }) + ' MJ';
  } else {
    outText = (ep / 1000).toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + ' kJ';
  }
  document.getElementById('epOut').textContent = outText;

  if (ep < 200000) {
    note = 'Aproximadamente a energia de uma lâmpada de LED ligada por algumas horas.';
  } else if (ep < 2000000) {
    note = 'Energia comparável ao consumo de uma casa pequena em um dia.';
  } else {
    note = 'Nessa escala, multiplicada por toneladas de água por segundo, é assim que uma usina como a Bracinho gera energia contínua.';
  }
  
  document.getElementById('calcNote').textContent = note;
}

// Conecta os elementos assim que o HTML carregar completamente
document.addEventListener('DOMContentLoaded', () => {
  // Inicializa o valor na tela
  updateCalc();

  // Escuta as ações nos botões e controles deslizantes
  document.getElementById('toggleBtn').addEventListener('click', toggleInduction);
  document.getElementById('massSlider').addEventListener('input', updateCalc);
  document.getElementById('heightSlider').addEventListener('input', updateCalc);
});