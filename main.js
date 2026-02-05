
const hearts = document.querySelector('.hearts');
function createHeart() {
  const heart = document.createElement('div');
  heart.className = 'heart';
  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.animationDuration = 6 + Math.random() * 6 + 's';
  hearts.appendChild(heart);
  setTimeout(() => heart.remove(), 12000);
}
setInterval(createHeart, 500);
const audio = document.getElementById('music');
function playMusic() {
  audio.play().catch(() => {});
  document.removeEventListener('click', playMusic);
  document.removeEventListener('touchstart', playMusic);
}
document.addEventListener('click', playMusic);
document.addEventListener('touchstart', playMusic);
