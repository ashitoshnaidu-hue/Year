const screens = [...document.querySelectorAll('.screen')];
function showScreen(id) {
  screens.forEach(screen => screen.classList.toggle('active', screen.id === id));
}
const noBtn = document.getElementById('noBtn');
const hint = document.getElementById('hint');
let noCount = 0;
noBtn.addEventListener('pointerenter', dodgeNo);
noBtn.addEventListener('click', dodgeNo);
function dodgeNo() {
  noCount++;
  const messages = [
    "Hehe, the yes button is right there! ♡",
    "Are you sure? The cat is getting shy 🥺",
    "One little yes won't hurt! 💗",
    "Okay okay... I'll ask nicely. Please? 🐾"
  ];
  hint.textContent = messages[Math.min(noCount - 1, messages.length - 1)];
  const x = Math.round((Math.random() - .5) * 150);
  const y = Math.round((Math.random() - .5) * 55);
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
}
document.getElementById('yesBtn').addEventListener('click', () => showScreen('camera'));

const cameraBtn = document.getElementById('cameraBtn');
const photoWrap = document.getElementById('photoWrap');
const photoHint = document.getElementById('photoHint');
cameraBtn.addEventListener('click', () => {
  photoWrap.classList.remove('hidden');
  document.getElementById('toEnvelope').classList.remove('hidden');
  photoHint.textContent = "A memory saved with a smile ♡";
  cameraBtn.classList.add('hidden');
});
document.getElementById('memoryPhoto').addEventListener('error', (event) => {
  event.currentTarget.style.display = 'none';
  const fallback = document.createElement('div');
  fallback.className = 'photo-caption';
  fallback.textContent = 'Add your favourite photo as photo.jpg to make this memory yours ♡';
  photoWrap.prepend(fallback);
});
document.getElementById('toEnvelope').addEventListener('click', () => showScreen('envelopeScreen'));

document.getElementById('envelope').addEventListener('click', () => {
  const envelope = document.getElementById('envelope');
  envelope.classList.add('open');
  document.getElementById('envelopeText').textContent = 'opening your little letter... ♡';
  setTimeout(() => showScreen('letterScreen'), 650);
});
function replay() {
  noBtn.style.transform = '';
  noCount = 0;
  cameraBtn.classList.remove('hidden');
  photoWrap.classList.add('hidden');
  document.getElementById('toEnvelope').classList.add('hidden');
  document.getElementById('envelope').classList.remove('open');
  document.getElementById('envelopeText').textContent = 'tap the envelope to open';
  showScreen('welcome');
}
document.getElementById('replay').addEventListener('click', replay);
document.getElementById('replay2').addEventListener('click', replay);

// Gentle floating hearts and sparkles.
const sparkleLayer = document.querySelector('.sparkle-layer');
function addSparkle() {
  const item = document.createElement('span');
  item.className = 'sparkle';
  item.textContent = Math.random() > .45 ? '♡' : '✧';
  item.style.left = `${Math.random() * 100}%`;
  item.style.bottom = '-20px';
  item.style.fontSize = `${12 + Math.random() * 15}px`;
  item.style.animationDuration = `${4 + Math.random() * 4}s`;
  sparkleLayer.appendChild(item);
  setTimeout(() => item.remove(), 8500);
}
setInterval(addSparkle, 850);
