(() => {
  const WHATSAPP = '22900000000';
  const categories = [
    ['all', 'Tout', 'fa-solid fa-fire'], ['grill', 'Grillades', 'fa-solid fa-drumstick-bite'],
    ['burger', 'Burgers', 'fa-solid fa-burger'], ['pizza', 'Pizzas', 'fa-solid fa-pizza-slice'],
    ['afri', 'Africain', 'fa-solid fa-bowl-food'], ['dessert', 'Desserts', 'fa-solid fa-cake-candles'],
    ['drink', 'Boissons', 'fa-solid fa-glass-water']
  ];
  const dishes = [
    { id: 1, category: 'grill', name: 'Poulet braisé entier', price: 4500, description: 'Poulet mariné aux épices, braisé au feu de bois.', emoji: '🍗', image: 'photo-1598103442097-8b74394b95c6' },
    { id: 2, category: 'grill', name: 'Brochettes de bœuf', price: 3500, description: 'Brochettes tendres, oignons grillés et sauce maison.', emoji: '🍢', image: 'photo-1529692236671-f1f6cf9683ba' },
    { id: 3, category: 'grill', name: 'Côtelettes d’agneau', price: 7500, description: 'Agneau au romarin, légumes rôtis à la braise.', emoji: '🍖', image: 'photo-1514516345957-556ca7d90a29' },
    { id: 4, category: 'burger', name: 'Burger La Braise', price: 4000, description: 'Steak minute, cheddar fumé et sauce maison.', emoji: '🍔', image: 'photo-1568901346375-23c9450c58cd' },
    { id: 5, category: 'burger', name: 'Double Cheese', price: 5000, description: 'Double steak, double cheddar et cornichons.', emoji: '🍔', image: 'photo-1550547660-d9450f859349' },
    { id: 6, category: 'burger', name: 'Chicken Crispy', price: 3800, description: 'Poulet croustillant, salade et mayo épicée.', emoji: '🍔', image: 'photo-1606755962773-d324e0a13086' },
    { id: 7, category: 'burger', name: 'Frites maison', price: 1500, description: 'Pommes de terre fraîches, double cuisson.', emoji: '🍟', image: 'photo-1573080496219-bb080dd4f877' },
    { id: 8, category: 'pizza', name: 'Pizza Margherita', price: 5500, description: 'Tomate, mozzarella et basilic, cuite au feu de bois.', emoji: '🍕', image: 'photo-1574071318508-1cdbab80d002' },
    { id: 9, category: 'pizza', name: 'Pizza Pepperoni', price: 6500, description: 'Pepperoni généreux, mozzarella et origan.', emoji: '🍕', image: 'photo-1628840042765-356cda07504e' },
    { id: 10, category: 'afri', name: 'Poisson braisé & attiéké', price: 6000, description: 'Bar braisé, attiéké, oignons, tomates et piment.', emoji: '🐟', image: 'photo-1519708227418-c8fd9a32b7a2' },
    { id: 11, category: 'afri', name: 'Riz jollof au poulet', price: 4000, description: 'Riz parfumé aux épices, accompagné de poulet grillé.', emoji: '🍛', image: 'photo-1604329760661-e71dc83f8f26' },
    { id: 12, category: 'afri', name: 'Alloco poulet', price: 3500, description: 'Bananes plantains, poulet et sauce tomate pimentée.', emoji: '🍌', image: 'photo-1626082927389-6cd097cdc6ec' },
    { id: 13, category: 'dessert', name: 'Moelleux chocolat', price: 2500, description: 'Cœur coulant et boule de glace vanille.', emoji: '🍫', image: 'photo-1606313564200-e75d5e30476c' },
    { id: 14, category: 'dessert', name: 'Crêpes gourmandes', price: 2000, description: 'Crêpes maison au chocolat ou caramel.', emoji: '🥞', image: 'photo-1519676867240-f03562e64548' },
    { id: 15, category: 'drink', name: 'Bissap maison', price: 1000, description: 'Jus d’hibiscus frais, menthe et gingembre.', emoji: '🥤', image: 'photo-1600271886742-f049cd451bba' },
    { id: 16, category: 'drink', name: 'Cocktail Braise', price: 3000, description: 'Ananas, gingembre et citron vert, sans alcool.', emoji: '🍹', image: 'photo-1514362545857-3bc16c4c7d1b' }
  ];
  const params = new URLSearchParams(location.search);
  let table = (params.get('table') || '').trim().slice(0, 32);
  const tableEntry = document.querySelector('#tableEntry');
  const tableMain = document.querySelector('#tableMain');
  const cartPanel = document.querySelector('#cartPanel');
  const demoQr = document.querySelector('#demoQr');
  const openDemo = document.querySelector('#openDemo');
  const tableLabel = document.querySelector('#tableLabel');
  const guestForm = document.querySelector('#guestForm');
  const guestNameInput = document.querySelector('#guestName');
  const guestStatus = document.querySelector('#guestStatus');
  const categoriesEl = document.querySelector('#categories');
  const dishList = document.querySelector('#dishList');
  const cartItems = document.querySelector('#cartItems');
  const cartTotal = document.querySelector('#cartTotal');
  const sendOrder = document.querySelector('#sendOrder');
  const peopleList = document.querySelector('#peopleList');
  const ordersList = document.querySelector('#ordersList');
  const orderCount = document.querySelector('#orderCount');
  const toast = document.querySelector('#toast');
  let storageKey = 'lb_table_unknown';
  let guestKey = 'lb_table_guest_unknown';
  const money = amount => `${amount.toLocaleString('fr-FR')} F`;
  let activeCategory = 'all';
  let cart = {};
  let state;
  let guestId;
  let guestName = '';
  let toastTimer;

  function loadState() {
    try {
      const saved = localStorage.getItem(storageKey);
      if (!saved) return { guests: {}, orders: [] };
      const parsed = JSON.parse(saved);
      if (!parsed || typeof parsed !== 'object' || !parsed.guests || !Array.isArray(parsed.orders)) {
        throw new Error('Données de table invalides.');
      }
      const cutoff = Date.now() - 2 * 60 * 1000;
      Object.keys(parsed.guests).forEach(id => {
        if (!parsed.guests[id].seenAt || parsed.guests[id].seenAt < cutoff) delete parsed.guests[id];
      });
      return parsed;
    } catch (error) {
      guestStatus.textContent = 'Impossible de lire les données de cette table sur cet appareil.';
      console.error('Lecture de la session de table impossible.', error);
      return { guests: {}, orders: [] };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(state));
    } catch (error) {
      guestStatus.textContent = 'Impossible de conserver cette commande sur cet appareil.';
      console.error('Enregistrement de la session de table impossible.', error);
      return false;
    }
    return true;
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, char => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[char]);
  }

  function renderCategories() {
    categoriesEl.innerHTML = categories.map(([id, label]) =>
      `<button class="table-category${activeCategory === id ? ' active' : ''}" type="button" data-category="${id}" aria-pressed="${activeCategory === id}"><i class="${categories.find(category => category[0] === id)[2]}" aria-hidden="true"></i>${label}</button>`
    ).join('');
  }

  function renderDishes() {
    const query = document.querySelector('#searchInput').value.trim().toLocaleLowerCase('fr');
    const visible = dishes.filter(dish =>
      (activeCategory === 'all' || dish.category === activeCategory) &&
      `${dish.name} ${dish.description}`.toLocaleLowerCase('fr').includes(query)
    );
    dishList.innerHTML = visible.length ? visible.map((dish, index) => `
      <article class="dish-card" style="animation-delay:${Math.min(index, 7) * 0.06}s">
        <div class="dish-visual" data-emoji="${dish.emoji}">
          <img loading="lazy" src="https://images.unsplash.com/${dish.image}?w=700&q=80" alt="${dish.name}" onerror="this.parentElement.classList.add('image-fallback');this.remove()">
          <span class="dish-index">#${String(dish.id).padStart(2, '0')}</span>
          <span class="dish-emoji" aria-hidden="true">${dish.emoji}</span>
          <span class="dish-price">${money(dish.price)}</span>
        </div>
        <div class="dish-body">
          <span class="dish-category">${categories.find(category => category[0] === dish.category)[1]}</span>
          <h3>${dish.name}</h3><p>${dish.description}</p>
          <button class="dish-add" type="button" data-add="${dish.id}" aria-label="Ajouter ${dish.name} au panier"><span>Ajouter au panier</span><i class="fa-solid fa-plus" aria-hidden="true"></i></button>
        </div>
      </article>`).join('') : '<p class="dish-empty">Aucun plat ne correspond à votre recherche.</p>';
  }

  function renderCart() {
    const entries = Object.entries(cart).filter(([, quantity]) => quantity > 0);
    const total = entries.reduce((sum, [id, quantity]) => {
      const dish = dishes.find(item => item.id === Number(id));
      return sum + dish.price * quantity;
    }, 0);
    cartTotal.textContent = money(total);
    sendOrder.disabled = entries.length === 0 || !guestId;
    cartItems.innerHTML = entries.length ? entries.map(([id, quantity]) => {
      const dish = dishes.find(item => item.id === Number(id));
      return `<div class="cart-line">
        <span class="cart-line-name">${dish.name}</span><span>${money(dish.price * quantity)}</span>
        <div class="cart-line-controls" aria-label="Quantité de ${dish.name}">
          <button type="button" data-change="-1" data-id="${dish.id}" aria-label="Retirer un ${dish.name}">−</button>
          <span>${quantity}</span>
          <button type="button" data-change="1" data-id="${dish.id}" aria-label="Ajouter un ${dish.name}">+</button>
        </div>
      </div>`;
    }).join('') : '<p class="cart-empty">Ajoutez un plat depuis le menu.</p>';
  }

  function renderPeople() {
    const guests = Object.values(state.guests);
    peopleList.innerHTML = guests.length ? guests.map(guest => `
      <span class="person-chip${guest.id === guestId ? ' is-me' : ''}">
        <span class="person-avatar" aria-hidden="true">${escapeHtml(guest.name.slice(0, 1).toLocaleUpperCase('fr'))}</span>
        ${escapeHtml(guest.name)}${guest.id === guestId ? ' (vous)' : ''}
      </span>`).join('') : '<span class="people-empty">Rejoignez la table pour apparaître ici.</span>';
  }

  function renderOrders() {
    orderCount.textContent = `${state.orders.length} commande${state.orders.length === 1 ? '' : 's'}`;
    ordersList.innerHTML = state.orders.length ? [...state.orders].reverse().map(order => {
      const lines = order.items.map(item => `${item.quantity} × ${escapeHtml(item.name)}`).join(' · ');
      return `<article class="order-card"><div><h3>${escapeHtml(order.name)}</h3><p>${lines}</p></div><b>${money(order.total)}</b></article>`;
    }).join('') : '<p class="orders-empty">Les commandes envoyées apparaîtront ici.</p>';
  }

  function render() {
    renderPeople();
    renderOrders();
    renderCart();
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
  }

  function newId() {
    return window.crypto && typeof window.crypto.randomUUID === 'function'
      ? window.crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  }

  function setTable(tableId) {
    table = tableId;
    storageKey = `lb_table_${encodeURIComponent(table)}`;
    guestKey = `lb_table_guest_${encodeURIComponent(table)}`;
    tableLabel.textContent = table === 'DEMO' ? 'Table démo' : `Table ${table}`;
  }

  if (table) {
    setTable(table);
    tableEntry.hidden = true;
    tableMain.hidden = false;
    cartPanel.hidden = false;
  } else {
    tableLabel.textContent = 'Démo';
    guestStatus.textContent = 'Votre prénom démo sera ajouté automatiquement à la table.';
    const qrTarget = new URL(location.href);
    qrTarget.search = '';
    qrTarget.hash = '';
    qrTarget.searchParams.set('table', 'DEMO');
    if (location.protocol === 'file:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1') {
      qrTarget.href = 'https://la-braise.example/table.html?table=DEMO';
    }
    demoQr.src = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&margin=0&data=${encodeURIComponent(qrTarget.href)}`;
  }

  state = loadState();
  function restoreGuest() {
    try {
      guestId = sessionStorage.getItem(guestKey);
      if (!guestId) {
        guestId = newId();
        sessionStorage.setItem(guestKey, guestId);
      }
      if (state.guests[guestId]) {
        guestName = state.guests[guestId].name;
        guestNameInput.value = guestName;
        guestStatus.textContent = `Vous commandez à la table ${table}.`;
        state.guests[guestId].seenAt = Date.now();
        saveState();
      }
    } catch (error) {
      guestId = newId();
      guestStatus.textContent = 'La session de commande est indisponible dans ce navigateur.';
      console.error('Création de la session client impossible.', error);
    }
  }
  if (table) restoreGuest();

  function startDemoTable() {
    setTable('DEMO');
    tableEntry.hidden = true;
    tableMain.hidden = false;
    cartPanel.hidden = false;
    state = loadState();
    restoreGuest();
    guestName = 'Client démo';
    guestNameInput.value = guestName;
    state.guests[guestId] = { id: guestId, name: guestName, seenAt: Date.now() };
    if (saveState()) {
      guestStatus.textContent = 'Vous découvrez le menu en tant que Client démo.';
      render();
      document.querySelector('#menu').scrollIntoView({ behavior: 'smooth' });
    }
  }
  openDemo.addEventListener('click', startDemoTable);
  if (table === 'DEMO') startDemoTable();

  guestForm.addEventListener('submit', event => {
    event.preventDefault();
    if (!table || !guestId) return;
    const name = guestNameInput.value.trim();
    if (!name) return;
    guestName = name;
    state.guests[guestId] = { id: guestId, name, seenAt: Date.now() };
    if (!saveState()) return;
    guestStatus.textContent = `Vous commandez à la table ${table}.`;
    guestNameInput.blur();
    render();
    showToast(`Bienvenue à table, ${name} !`);
  });

  categoriesEl.addEventListener('click', event => {
    const button = event.target.closest('[data-category]');
    if (!button) return;
    activeCategory = button.dataset.category;
    renderCategories();
    renderDishes();
  });
  document.querySelector('#searchInput').addEventListener('input', renderDishes);
  dishList.addEventListener('click', event => {
    const button = event.target.closest('[data-add]');
    if (!button) return;
    if (!guestId || !state.guests[guestId]) {
      guestNameInput.focus();
      showToast('Indiquez votre prénom pour commencer.');
      return;
    }
    const id = button.dataset.add;
    cart[id] = (cart[id] || 0) + 1;
    renderCart();
    showToast('Plat ajouté à votre sélection.');
  });
  cartItems.addEventListener('click', event => {
    const button = event.target.closest('[data-change]');
    if (!button) return;
    const id = button.dataset.id;
    cart[id] = (cart[id] || 0) + Number(button.dataset.change);
    if (cart[id] <= 0) delete cart[id];
    renderCart();
  });

  sendOrder.addEventListener('click', () => {
    if (!guestId || !state.guests[guestId]) {
      showToast('Indiquez votre prénom pour envoyer la commande.');
      return;
    }
    const items = Object.entries(cart).filter(([, quantity]) => quantity > 0).map(([id, quantity]) => {
      const dish = dishes.find(item => item.id === Number(id));
      return { id: dish.id, name: dish.name, quantity, unitPrice: dish.price };
    });
    if (!items.length) return;
    const total = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
    const order = { id: newId(), name: guestName, items, total, createdAt: new Date().toISOString() };
    state.orders.push(order);
    if (!saveState()) {
      state.orders.pop();
      return;
    }
    const lines = items.map(item => `• ${item.quantity} × ${item.name} — ${money(item.unitPrice * item.quantity)}`).join('\n');
    const message = `Bonjour La Braise 👋\nCommande à table ${table}\nClient : ${guestName}\n\n${lines}\n\nTotal : ${money(total)}`;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
    cart = {};
    render();
    showToast('Commande enregistrée pour cette table.');
  });

  window.addEventListener('storage', event => {
    if (event.key !== storageKey || !event.newValue) return;
    try {
      const updated = JSON.parse(event.newValue);
      if (!updated || typeof updated !== 'object' || !updated.guests || !Array.isArray(updated.orders)) {
        throw new Error('Données de table invalides.');
      }
      const cutoff = Date.now() - 2 * 60 * 1000;
      Object.keys(updated.guests).forEach(id => {
        if (!updated.guests[id].seenAt || updated.guests[id].seenAt < cutoff) delete updated.guests[id];
      });
      state = updated;
      render();
    } catch (error) {
      guestStatus.textContent = 'Une mise à jour de la table n’a pas pu être lue.';
      console.error('Mise à jour de la session de table invalide.', error);
    }
  });

  setInterval(() => {
    if (!guestId || !state.guests[guestId]) return;
    state.guests[guestId].seenAt = Date.now();
    const cutoff = Date.now() - 2 * 60 * 1000;
    Object.keys(state.guests).forEach(id => {
      if (!state.guests[id].seenAt || state.guests[id].seenAt < cutoff) delete state.guests[id];
    });
    if (saveState()) renderPeople();
  }, 30000);

  renderCategories();
  renderDishes();
  render();
})();
