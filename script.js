const items = [
  { file: 'football', tab: '⚽ Футбол', name: 'Футбол добы',
    desc: 'Классикалық ақ-қара доп: 12 бесбұрыш және 20 алтыбұрыш.',
    facts: { 'Өлшемі': '№5, диаметрі ≈ 22 см', 'Салмағы': '410–450 г', 'Команда': '11 ойыншы' } },
  { file: 'basketball', tab: '🏀 Баскетбол', name: 'Баскетбол добы',
    desc: 'Бұдырлы қызғылт сары беті допты қолда ұстауға көмектеседі.',
    facts: { 'Өлшемі': '№7, диаметрі ≈ 24 см', 'Салмағы': '≈ 600 г', 'Команда': '5 ойыншы' } },
  { file: 'tennis', tab: '🎾 Теннис', name: 'Теннис добы',
    desc: 'Киізбен қапталған, ақ жолағы бар жеңіл доп.',
    facts: { 'Өлшемі': 'диаметрі ≈ 6,7 см', 'Салмағы': '56–59 г', 'Ойыншылар': '1×1 немесе 2×2' } },
  { file: 'dumbbell', tab: '🏋️ Гантель', name: 'Гантель',
    desc: 'Қол, иық және кеуде бұлшықеттерін жаттықтыруға арналған құрал.',
    facts: { 'Ұзындығы': '≈ 34 см', 'Қолданылуы': 'күш жаттығулары', 'Кеңес': 'жеңіл салмақтан баста' } }
];

const $ = id => document.getElementById(id);
const mv = $('mv');
let current = 0;

function show(i) {
  current = i;
  const item = items[i];
  const src = `models/${item.file}.glb`;
  if (mv.getAttribute('src') !== src) {
    $('status').textContent = 'Модель жүктелуде…';
    mv.setAttribute('src', src);
  }
  mv.alt = item.name;
  $('name').textContent = item.name;
  $('desc').textContent = item.desc;
  $('facts').innerHTML = Object.entries(item.facts)
    .map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('');
  [...$('tabs').children].forEach((b, n) => {
    b.classList.toggle('active', n === i);
    b.setAttribute('aria-pressed', n === i);
  });
}

items.forEach((item, i) => {
  const b = document.createElement('button');
  b.textContent = item.tab;
  b.onclick = () => show(i);
  $('tabs').appendChild(b);
});

mv.addEventListener('load', () => {
  $('status').textContent = '';
  $('arNote').hidden = mv.canActivateAR;
});
mv.addEventListener('error', () => {
  $('status').textContent = 'Модель жүктелмеді. Сайтты сервер арқылы ашыңыз.';
});

$('rotate').onclick = e => {
  const on = mv.toggleAttribute('auto-rotate');
  e.target.textContent = on ? '⏸ Айналуды тоқтату' : '▶ Айналдыру';
  e.target.setAttribute('aria-pressed', on);
};
$('reset').onclick = () => {
  mv.cameraOrbit = '0deg 75deg 105%';
  mv.fieldOfView = 'auto';
  mv.resetTurntableRotation();
};

if (location.protocol === 'file:') {
  $('status').textContent = '3D модель көрінуі үшін Live Server немесе хостинг қажет.';
}
show(current);
