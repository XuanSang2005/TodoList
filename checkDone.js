function ensureCelebrateLayer() {
  if (document.getElementById('celebrate')) return;
  const wrap = document.createElement('div');
  wrap.id = 'celebrate';
  wrap.innerHTML = `
    <div class="message">🎉 Chơi game thôiii! 🎉</div>
    <div class="confetti-box"></div>
  `;
  document.body.appendChild(wrap);
}

function launchCelebrate(duration = 2000, pieces = 120) {
  ensureCelebrateLayer();
  const layer = document.getElementById('celebrate');
  const box = layer.querySelector('.confetti-box');
  box.innerHTML = '';

  const colors = ['c1','c2','c3','c4','c5'];
  const vw = Math.max(document.documentElement.clientWidth || 0, window.innerWidth || 0);

  for (let i = 0; i < pieces; i++) {
    const el = document.createElement('span');
    el.className = `confetti ${colors[i % colors.length]}`;

    const left = Math.random() * vw;
    const delay = Math.random() * 300;               
    const time = 1000 + Math.random() * 1400;

    el.style.left = `${left}px`;
    el.style.animationDuration = `${time}ms`;
    el.style.animationDelay = `${delay}ms`;
    el.style.transform = `translateY(-10vh) rotate(${Math.random()*360}deg)`;

    box.appendChild(el);
  }

  layer.classList.add('show');
  setTimeout(() => layer.classList.remove('show'), duration);
}

function checkAllDone() {
  if (cart.length === 0) return;
  const allDone = cart.every(x => x.condition === true);
  if (allDone) launchCelebrate();
}
list.addEventListener('change', (e) => {
  const cb = e.target.closest('input[type="checkbox"]');
  if (!cb) return;
  const idx = Number((cb.id || '').split('-')[1]);
  if (Number.isFinite(idx) && cart[idx]) {
    cart[idx].condition = cb.checked;
    localStorage.setItem("cart", JSON.stringify(cart));
    checkAllDone();
  }
});
