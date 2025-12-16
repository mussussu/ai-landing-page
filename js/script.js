async function loadTools(){
  try{
    const res = await fetch('/data/tools.json');
    const tools = await res.json();
    renderTools(tools);
    populateCategories(tools);
  }catch(e){
    console.error('Error cargando tools:',e);
    document.getElementById('tools-grid').innerHTML = '<p style="color:#f88">No se pudieron cargar las herramientas.</p>';
  }
}

function renderTools(tools){
  const grid = document.getElementById('tools-grid');
  grid.innerHTML = '';
  tools.forEach(t=>{
    const card = document.createElement('article');
    card.className = 'tool-card';
    card.innerHTML = `
      <div class="top">
        <div class="tool-logo">${(t.name[0]||'?').toUpperCase()}</div>
        <div>
          <h3>${t.name}</h3>
          <p>${t.short}</p>
        </div>
      </div>
      <div class="tool-meta">
        <span class="muted">${t.category}</span>
        <a href="${t.url}" target="_blank" rel="noopener">Visitar</a>
      </div>
    `;
    grid.appendChild(card);
  })
}

function populateCategories(tools){
  const sel = document.getElementById('filter-category');
  const set = new Set(tools.map(t=>t.category));
  Array.from(set).sort().forEach(cat=>{
    const opt = document.createElement('option');
    opt.value = cat; opt.textContent = cat; sel.appendChild(opt);
  })
}

function applyFilters(tools){
  const q = document.getElementById('search').value.toLowerCase().trim();
  const cat = document.getElementById('filter-category').value;
  const filtered = tools.filter(t=>{
    const matchesQ = q === '' || t.name.toLowerCase().includes(q) || t.short.toLowerCase().includes(q) || t.category.toLowerCase().includes(q);
    const matchesCat = !cat || t.category === cat;
    return matchesQ && matchesCat;
  });
  renderTools(filtered);
}

// state
let _allTools = [];

async function main(){
  try{
    const r = await fetch('/data/tools.json');
    _allTools = await r.json();
    renderTools(_allTools);
    populateCategories(_allTools);

    document.getElementById('search').addEventListener('input',()=>applyFilters(_allTools));
    document.getElementById('filter-category').addEventListener('change',()=>applyFilters(_allTools));
  }catch(e){console.error(e)}
}

// arrancar
document.addEventListener('DOMContentLoaded', main);
