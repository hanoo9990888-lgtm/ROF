document.addEventListener('DOMContentLoaded', () => {
  const stars = document.getElementById('stars');
  const card = document.getElementById('card');
  const playBtn = document.getElementById('playBtn');
  const audio = document.getElementById('sound');

  // إنشاء نجوم ديناميكية
  for (let i = 0; i < 40; i++) {
    const star = document.createElement('div');
    star.style.position = 'absolute';
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.color = i % 3 === 0 ? '#ff9ec9' : i % 3 === 1 ? '#74b9ff' : '#a3d9ff';
    star.style.opacity = Math.random() * 0.7 + 0.3;
    star.style.fontSize = `${Math.random() * 10 + 6}px`;
    star.style.pointerEvents = 'none';
    star.textContent = '★';
    star.style.animation = `twinkle ${3 + Math.random() * 4}s infinite alternate`;
    stars.appendChild(star);
  }

  // إضافة أنماط الحركة ديناميكيًا (لدعم جميع المتصفحات)
  const style = document.createElement('style');
  style.textContent = `
    @keyframes twinkle {
      0% { opacity: 0.3; transform: scale(0.9); }
      100% { opacity: 0.9; transform: scale(1.1); }
    }
  `;
  document.head.appendChild(style);

  // تأثير دخول البطاقة
  card.style.opacity = '0';
  card.style.transform = 'translateY(20px)';
  setTimeout(() => {
    card.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
    card.style.opacity = '1';
    card.style.transform = 'translateY(0)';
  }, 200);

  // تشغيل الصوت عند أول تفاعل
  const startAudio = () => {
    audio.play().catch(() => {});
    playBtn.textContent = '🎀 جاري الاحتفال!';
    playBtn.disabled = true;
    playBtn.style.background = 'linear-gradient(135deg, #a8e6cf, #dcedc1)';
    document.body.removeEventListener('click', startAudio);
    document.body.removeEventListener('touchstart', startAudio);
  };

  document.body.addEventListener('click', startAudio, { once: true });
  document.body.addEventListener('touchstart', startAudio, { once: true });
});