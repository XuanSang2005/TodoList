const input = document.getElementById('todo-input');
const button = document.getElementById('add-button');
const list = document.querySelector('#todo-list');

function loadCart() {
  try {
    const raw = localStorage.getItem("cart");
    const parsed = raw ? JSON.parse(raw) : null;
    return Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

let cart = loadCart() || [
  { id: 1, content: 'gym-workout', condition: true },
  { id: 2, content: 'finish work', condition: true },
  { id: 3, content: 'study', condition: true }
];

localStorage.setItem("cart", JSON.stringify(cart));

function renderCart() {
  list.innerHTML = "";
  cart.forEach((item, index) => {
    const id = `todo-${index}`;
    list.innerHTML += `
      <li class="todo">
        <input type="checkbox" id="${id}" ${item.condition ? 'checked' : ''}>
        <label class="custom-checkbox" for="${id}">
          <img style="opacity: 0;" src="icons/check_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg">
        </label>
        <label for="${id}" class="todo-text">${item.content}</label>
        <button class="delete-button" data-index="${index}">
          <img src="icons/delete_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg">
        </button>
      </li>
    `;
  });
}

renderCart();

button.addEventListener("click", (e) => {
  e.preventDefault?.();

  const value = input.value.trim();
  if (!value) return; 

  cart.push({
    id: Date.now(),
    content: value,
    condition: false
  });

  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
  input.value = "";
});

list.addEventListener('click', (e) => {
  const btn = e.target.closest('.delete-button');
  if (!btn) return;
  const i = Number(btn.dataset.index);
  cart.splice(i, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
});

list.addEventListener('mousemove', (e) => {
  const card = e.target.closest('.todo');
  if (!card) return;

  const rect = card.getBoundingClientRect();
  const x = e.clientX - rect.left; 
  const y = e.clientY - rect.top;  

  const rotateX = ((y / rect.height) - 0.5) * 15; 
  const rotateY = ((x / rect.width) - 0.5) * -15;

  card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
});

list.addEventListener('mouseleave', (e) => {
  const card = e.target.closest('.todo');
  if (card) {
    card.style.transform = 'rotateX(0) rotateY(0) scale(1)';
  }
});
