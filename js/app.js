// Expense Tracker (Chart.js + localStorage)
const STORAGE_KEY = 'expenses_v1';
let items = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');

const form = document.getElementById('addForm');
const listEl = document.getElementById('list');
const totalEl = document.getElementById('total');
const ctx = document.getElementById('chart').getContext('2d');

function save(){
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  render();
}

function addItem(desc, amount, category){
  items.unshift({id: Date.now(), desc, amount: +amount, category});
  save();
}

function removeItem(id){
  items = items.filter(i => i.id !== id);
  save();
}

function render() {
  // list
  listEl.innerHTML = items.map(i => `
    <li>
      <div><strong>${escapeHtml(i.desc)}</strong><div class="muted">${i.category}</div></div>
      <div>$${i.amount.toFixed(2)} <button data-id="${i.id}" class="del">Del</button></div>
    </li>
  `).join('') || '<li>No transactions</li>';

  // attach delete listeners
  listEl.querySelectorAll('.del').forEach(b => b.addEventListener('click', e => removeItem(+b.dataset.id)));

  // total
  const total = items.reduce((s, it) => s + it.amount, 0);
  totalEl.textContent = total.toFixed(2);

  // chart by category
  const grouped = items.reduce((acc, it) => { acc[it.category] = (acc[it.category]||0) + it.amount; return acc; }, {});
  const labels = Object.keys(grouped);
  const data = labels.map(l => grouped[l]);

  if (window._chart) window._chart.destroy();
  window._chart = new Chart(ctx, {
    type: 'doughnut',
    data: { labels, datasets: [{ data, backgroundColor: generateColors(labels.length) }] },
    options: { responsive: true, plugins: { legend: { position: 'bottom' } } }
  });
}

function generateColors(n){
  const base = ['#0b69ff','#5ac8ff','#ffb86b','#ff6b6b','#8ef6a0','#c084fc'];
  return Array.from({length:n}).map((_,i)=>base[i % base.length]);
}

function escapeHtml(s){ return String(s).replace(/[&<>"']/g, (m)=>({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' })[m]); }

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const desc = data.get('desc').trim();
  const amount = data.get('amount');
  const category = data.get('category') || 'General';
  if (!desc || !amount || isNaN(amount)) return alert('Please provide a description and numeric amount');
  addItem(desc, parseFloat(amount), category);
  form.reset();
});

render();
