// Учебные данные, тенге. Рост выручки — условный сценарий.
const revenue0 = 500000;
const variableCost = 280000;
const otherCost = 70000;
const ads0 = 30000;
let chart = null;
const money = n => Math.round(n).toLocaleString('ru-RU') + ' ₸';
function result(revenue, ads) {
  return revenue - variableCost - otherCost - ads;
}
function showScenario() {
  const adsInput = document.getElementById('adsInput');
  const growthInput = document.getElementById('growthInput');

  const adsValue = adsInput.value.trim();
  const growthValue = growthInput.value.trim();

  const ads = Number(adsValue);
  const growth = Number(growthValue);

  const message = document.getElementById('message');

  if (adsValue === '' || growthValue === '') {
    message.textContent = 'Ошибка: заполните все поля.';
    return;
  }

  if (!Number.isFinite(ads) || !Number.isFinite(growth) ||
      ads < 0 || growth < 0 || growth > 100) {
    message.textContent =
      'Ошибка: реклама не может быть отрицательной, а рост выручки должен быть от 0 до 100%.';
    return;
  }
  if (!Number.isFinite(ads) || !Number.isFinite(growth) ||
      ads < 0 || growth < 0 || growth > 100) {
    message.textContent = 'Ошибка: проверьте суммы и процент.';
    return;
  }
  const revenue1 = revenue0 * (1 + growth / 100);
  const baseProfit = result(revenue0, ads0);
  const newProfit = result(revenue1, ads);
  // Расчёт минимального прироста выручки
const minRevenueIncrease = Math.max(0, ads - ads0);

const minGrowth = (minRevenueIncrease / revenue0) * 100;

const minimumGrowthElement =
  document.getElementById('minimumGrowth');

if (ads <= ads0) {
  minimumGrowthElement.textContent =
    'Рекламный бюджет не увеличился. Дополнительный прирост выручки не требуется.';
} else {
  minimumGrowthElement.textContent =
    'Минимальный прирост выручки для сохранения исходного результата: ' +
    money(minRevenueIncrease) + ' (' + minGrowth.toFixed(2) + '%)';
}
  document.getElementById('revenue').textContent = money(revenue1);
  document.getElementById('totalCost').textContent =
    money(variableCost + otherCost + ads);
  document.getElementById('profit').textContent = money(newProfit);
  message.textContent = 'Базовый результат: ' + money(baseProfit) +
    '; изменение: ' + money(newProfit - baseProfit);
  if (typeof Chart === 'undefined') {
    message.textContent += ' (Chart.js не загрузился)'; return;
  }
  if (chart) chart.destroy();
  chart = new Chart(document.getElementById('financeChart'), {
    type: 'bar',
    data: {
      labels: ['Базовый', 'Новый'],
      datasets: [{ label: 'Финансовый результат (₸)',
                   data: [baseProfit, newProfit],
                   backgroundColor: ['#5079a4', '#5b997c'] }]
    },
    options: { responsive: true, scales: { y: { beginAtZero: true } } }
  });
}
document.getElementById('calculateBtn')
  .addEventListener('click', showScenario);
showScenario();
