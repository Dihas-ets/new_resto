(() => {
  const categories = [
    ['all', 'Tout', 'fa-solid fa-fire'], ['grill', 'Grillades', 'fa-solid fa-drumstick-bite'],
    ['burger', 'Burgers', 'fa-solid fa-burger'], ['pizza', 'Pizzas', 'fa-solid fa-pizza-slice'],
    ['afri', 'Africain', 'fa-solid fa-bowl-food'], ['dessert', 'Desserts', 'fa-solid fa-cake-candles'],
    ['drink', 'Boissons', 'fa-solid fa-glass-water']
  ];
  const dishes = [
    { id: 1, category: 'grill', name: 'Poulet braisé entier', price: 4500, description: 'Poulet mariné aux épices, braisé au feu de bois.', emoji: '🍗', image: 'photo-1598103442097-8b74394b95c6', accompaniments: [{ id: 'alloco', name: 'Alloco', price: 1500 }, { id: 'frites', name: 'Frites maison', price: 1500 }, { id: 'attieke', name: 'Attiéké', price: 1000 }, { id: 'riz', name: 'Riz', price: 1000 }] },
    { id: 2, category: 'grill', name: 'Brochettes de bœuf', price: 3500, description: 'Brochettes tendres, oignons grillés et sauce maison.', emoji: '🍢', image: 'photo-1529692236671-f1f6cf9683ba', accompaniments: [{ id: 'alloco', name: 'Alloco', price: 1500 }, { id: 'frites', name: 'Frites maison', price: 1500 }, { id: 'attieke', name: 'Attiéké', price: 1000 }, { id: 'riz', name: 'Riz', price: 1000 }] },
    { id: 3, category: 'grill', name: 'Côtelettes d’agneau', price: 7500, description: 'Agneau au romarin, légumes rôtis à la braise.', emoji: '🍖', image: 'photo-1514516345957-556ca7d90a29', accompaniments: [{ id: 'legumes', name: 'Légumes grillés', price: 1000 }, { id: 'frites', name: 'Frites maison', price: 1500 }, { id: 'attieke', name: 'Attiéké', price: 1000 }] },
    { id: 4, category: 'burger', name: 'Burger La Braise', price: 4000, description: 'Steak minute, cheddar fumé et sauce maison.', emoji: '🍔', image: 'photo-1568901346375-23c9450c58cd', accompaniments: [{ id: 'frites', name: 'Frites maison', price: 1500 }, { id: 'salade', name: 'Salade fraîche', price: 1000 }] },
    { id: 5, category: 'burger', name: 'Double Cheese', price: 5000, description: 'Double steak, double cheddar et cornichons.', emoji: '🍔', image: 'photo-1550547660-d9450f859349', accompaniments: [{ id: 'frites', name: 'Frites maison', price: 1500 }, { id: 'salade', name: 'Salade fraîche', price: 1000 }] },
    { id: 6, category: 'burger', name: 'Chicken Crispy', price: 3800, description: 'Poulet croustillant, salade et mayo épicée.', emoji: '🍔', image: 'photo-1606755962773-d324e0a13086', accompaniments: [{ id: 'frites', name: 'Frites maison', price: 1500 }, { id: 'salade', name: 'Salade fraîche', price: 1000 }] },
    { id: 7, category: 'burger', name: 'Frites maison', price: 1500, description: 'Pommes de terre fraîches, double cuisson.', emoji: '🍟', image: 'photo-1573080496219-bb080dd4f877' },
    { id: 8, category: 'pizza', name: 'Pizza Margherita', price: 5500, description: 'Tomate, mozzarella et basilic, cuite au feu de bois.', emoji: '🍕', image: 'photo-1574071318508-1cdbab80d002' },
    { id: 9, category: 'pizza', name: 'Pizza Pepperoni', price: 6500, description: 'Pepperoni généreux, mozzarella et origan.', emoji: '🍕', image: 'photo-1628840042765-356cda07504e' },
    { id: 10, category: 'afri', name: 'Poisson braisé & attiéké', price: 6000, description: 'Bar braisé, attiéké, oignons, tomates et piment.', emoji: '🐟', image: 'photo-1519708227418-c8fd9a32b7a2', accompaniments: [{ id: 'alloco', name: 'Alloco', price: 1500 }, { id: 'frites', name: 'Frites maison', price: 1500 }, { id: 'riz', name: 'Riz', price: 1000 }] },
    { id: 11, category: 'afri', name: 'Riz jollof au poulet', price: 4000, description: 'Riz parfumé aux épices, accompagné de poulet grillé.', emoji: '🍛', image: 'photo-1604329760661-e71dc83f8f26' },
    { id: 12, category: 'afri', name: 'Alloco poulet', price: 3500, description: 'Bananes plantains, poulet et sauce tomate pimentée.', emoji: '🍌', image: 'photo-1626082927389-6cd097cdc6ec', accompaniments: [{ id: 'frites', name: 'Frites maison', price: 1500 }, { id: 'riz', name: 'Riz', price: 1000 }, { id: 'attieke', name: 'Attiéké', price: 1000 }] },
    { id: 13, category: 'dessert', name: 'Moelleux chocolat', price: 2500, description: 'Cœur coulant et boule de glace vanille.', emoji: '🍫', image: 'photo-1606313564200-e75d5e30476c' },
    { id: 14, category: 'dessert', name: 'Crêpes gourmandes', price: 2000, description: 'Crêpes maison au chocolat ou caramel.', emoji: '🥞', image: 'photo-1519676867240-f03562e64548' },
    { id: 15, category: 'drink', name: 'Bissap maison', price: 1000, description: 'Jus d’hibiscus frais, menthe et gingembre.', emoji: '🥤', image: 'photo-1600271886742-f049cd451bba' },
    { id: 16, category: 'drink', name: 'Cocktail Braise', price: 3000, description: 'Ananas, gingembre et citron vert, sans alcool.', emoji: '🍹', image: 'photo-1514362545857-3bc16c4c7d1b' }
  ];
  const params = new URLSearchParams(location.search);
  let table = (params.get('table') || '').trim().slice(0, 32);
  const tableEntry = document.querySelector('#tableEntry');
  const tableHero = document.querySelector('#tableHero');
  const tableMain = document.querySelector('#tableMain');
  const mobileNav = document.querySelector('#mobileNav');
  const mobileOrdersCount = document.querySelector('#mobileOrdersCount');
  const mobileCartCount = document.querySelector('#mobileCartCount');
  const cartPanel = document.querySelector('#cartPanel');
  const scannerFrame = document.querySelector('#scannerFrame');
  const scannerVideo = document.querySelector('#scannerVideo');
  const scannerStatus = document.querySelector('#scannerStatus');
  const startScanner = document.querySelector('#startScanner');
  const stopScanner = document.querySelector('#stopScanner');
  const openDemo = document.querySelector('#openDemo');
  const tableLabel = document.querySelector('#tableLabel');
  const guestForm = document.querySelector('#guestForm');
  const guestNameInput = document.querySelector('#guestName');
  const guestStatus = document.querySelector('#guestStatus');
  const categoriesEl = document.querySelector('#categories');
  const dishList = document.querySelector('#dishList');
  const cartItems = document.querySelector('#cartItems');
  const cartTotal = document.querySelector('#cartTotal');
  const cartCount = document.querySelector('#cartCount');
  const cartItemCount = document.querySelector('#cartItemCount');
  const cartToggle = document.querySelector('#cartToggle');
  const cartDetails = document.querySelector('#cartDetails');
  const closeCart = document.querySelector('#closeCart');
  const sendOrder = document.querySelector('#sendOrder');
  const dishDialog = document.querySelector('#dishDialog');
  const detailImageWrap = document.querySelector('#detailImageWrap');
  const detailImage = document.querySelector('#detailImage');
  const detailEmoji = document.querySelector('#detailEmoji');
  const detailCategory = document.querySelector('#detailCategory');
  const detailTitle = document.querySelector('#detailTitle');
  const detailDescription = document.querySelector('#detailDescription');
  const accompanimentGroup = document.querySelector('#accompanimentGroup');
  const accompanimentOptions = document.querySelector('#accompanimentOptions');
  const detailQuantity = document.querySelector('#detailQuantity');
  const detailAdd = document.querySelector('#detailAdd');
  const closeDish = document.querySelector('#closeDish');
  const peopleList = document.querySelector('#peopleList');
  const ordersList = document.querySelector('#ordersList');
  const orderCount = document.querySelector('#orderCount');
  const toast = document.querySelector('#toast');
  let storageKey = 'lb_table_unknown';
  let guestKey = 'lb_table_guest_unknown';
  const money = amount => `${amount.toLocaleString('fr-FR')} F`;
  let activeCategory = 'all';
  let cart = [];
  let selectedDish;
  let selectedAccompaniments = [];
  let selectedQuantity = 1;
  let state;
  let guestId;
  let guestName = '';
  let toastTimer;
  let scannerStream;
  let scannerRunning = false;
  let scannerTimer;
  let qrDetector;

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
      <article class="dish-card" data-dish="${dish.id}" style="animation-delay:${Math.min(index, 7) * 0.06}s">
        <div class="dish-visual" data-emoji="${dish.emoji}">
          <img loading="lazy" src="https://images.unsplash.com/${dish.image}?w=700&q=80" alt="${dish.name}" onerror="this.parentElement.classList.add('image-fallback');this.remove()">
          <span class="dish-price">${money(dish.price)}</span>
        </div>
        <div class="dish-body">
          <span class="dish-category">${categories.find(category => category[0] === dish.category)[1]}</span>
          <h3>${dish.name}</h3><p>${dish.description}</p>
          <button class="dish-add" type="button" data-detail="${dish.id}" aria-label="Voir les détails de ${dish.name}"><span>Voir le plat</span><i class="fa-solid fa-arrow-right" aria-hidden="true"></i></button>
        </div>
      </article>`).join('') : '<p class="dish-empty">Aucun plat ne correspond à votre recherche.</p>';
  }

  function renderCart() {
    const entries = cart.filter(line => line.quantity > 0);
    const count = entries.reduce((sum, line) => sum + line.quantity, 0);
    const total = entries.reduce((sum, line) => {
      const dish = dishes.find(item => item.id === line.dishId);
      const accompanimentsTotal = line.accompaniments.reduce((subtotal, option) => subtotal + option.price, 0);
      return sum + (dish.price + accompanimentsTotal) * line.quantity;
    }, 0);
    cartCount.textContent = count;
    cartCount.hidden = count === 0;
    mobileCartCount.textContent = count;
    mobileCartCount.hidden = count === 0;
    cartItemCount.textContent = `${count} article${count === 1 ? '' : 's'}`;
    cartTotal.textContent = money(total);
    sendOrder.disabled = entries.length === 0 || !guestId;
    cartItems.innerHTML = entries.length ? entries.map(line => {
      const dish = dishes.find(item => item.id === line.dishId);
      const accompaniments = line.accompaniments.map(option => escapeHtml(option.name)).join(', ');
      const unitPrice = dish.price + line.accompaniments.reduce((subtotal, option) => subtotal + option.price, 0);
      return `<div class="cart-line">
        <span class="cart-line-name">${dish.name}${accompaniments ? `<small>+ ${accompaniments}</small>` : ''}</span>
        <span class="cart-line-price">${money(unitPrice * line.quantity)}</span>
        <div class="cart-line-controls" aria-label="Quantité de ${dish.name}">
          <button type="button" data-change="-1" data-key="${line.key}" aria-label="Retirer un ${dish.name}">−</button>
          <span>${line.quantity}</span>
          <button type="button" data-change="1" data-key="${line.key}" aria-label="Ajouter un ${dish.name}">+</button>
        </div>
      </div>`;
    }).join('') : '<p class="cart-empty">Votre panier est vide.</p>';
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
    orderCount.textContent = state.orders.length;
    mobileOrdersCount.textContent = state.orders.length;
    mobileOrdersCount.hidden = state.orders.length === 0;
    ordersList.innerHTML = state.orders.length ? [...state.orders].reverse().map(order => {
      const accompaniments = item => (item.accompaniments || (item.accompaniment ? [{ name: item.accompaniment }] : []))
        .map(option => escapeHtml(option.name)).join(', ');
      const lines = order.items.map(item => `${item.quantity} × ${escapeHtml(item.name)}${accompaniments(item) ? ` (+ ${accompaniments(item)})` : ''}`).join(' · ');
      const canCancel = order.guestId === guestId || (!order.guestId && order.name === guestName);
      return `<article class="order-card">
        <div class="order-card-copy"><h3>${escapeHtml(order.name)}</h3><p>${lines}</p></div>
        <div class="order-card-actions"><b>${money(order.total)}</b>
          ${canCancel ? `<button class="order-cancel" type="button" data-cancel-order="${escapeHtml(order.id)}">Annuler</button>` : ''}
        </div>
      </article>`;
    }).join('') : '<p class="orders-empty">Aucune commande pour le moment.</p>';
  }

  function render() {
    renderPeople();
    renderOrders();
    renderCart();
  }

  function updateDetailPrice() {
    const accompanimentsTotal = selectedAccompaniments.reduce((sum, option) => sum + option.price, 0);
    detailQuantity.textContent = selectedQuantity;
    detailAdd.textContent = `Ajouter · ${money((selectedDish.price + accompanimentsTotal) * selectedQuantity)}`;
  }

  function openDish(id) {
    selectedDish = dishes.find(dish => dish.id === id);
    if (!selectedDish) return;
    selectedAccompaniments = [];
    selectedQuantity = 1;
    detailImageWrap.classList.remove('image-fallback');
    detailImage.src = `https://images.unsplash.com/${selectedDish.image}?w=900&q=85`;
    detailImage.alt = selectedDish.name;
    detailEmoji.textContent = selectedDish.emoji;
    detailCategory.textContent = categories.find(category => category[0] === selectedDish.category)[1];
    detailTitle.textContent = selectedDish.name;
    detailDescription.textContent = selectedDish.description;
    accompanimentGroup.hidden = !selectedDish.accompaniments || selectedDish.accompaniments.length === 0;
    accompanimentOptions.innerHTML = (selectedDish.accompaniments || []).map(option => `
        <label class="accompaniment-option"><input type="checkbox" name="accompaniment" value="${option.id}"><span>${option.name}<small>+ ${money(option.price)}</small></span></label>
      `).join('');
    updateDetailPrice();
    dishDialog.hidden = false;
    document.body.classList.add('lock');
    closeDish.focus();
  }

  function closeDishDialog() {
    dishDialog.hidden = true;
    document.body.classList.remove('lock');
  }

  function setCartOpen(open) {
    cartDetails.hidden = !open;
    cartPanel.classList.toggle('is-open', open);
    cartToggle.setAttribute('aria-expanded', String(open));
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

  function stopCameraScanner() {
    scannerRunning = false;
    clearTimeout(scannerTimer);
    if (scannerStream) scannerStream.getTracks().forEach(track => track.stop());
    scannerStream = null;
    qrDetector = null;
    scannerVideo.srcObject = null;
    scannerFrame.classList.remove('is-active');
    startScanner.hidden = false;
    stopScanner.hidden = true;
  }

  function openScannedTable(value) {
    let scannedUrl;
    try {
      scannedUrl = new URL(value, location.href);
    } catch (error) {
      scannerStatus.textContent = 'Ce QR code ne contient pas une adresse de table valide.';
      return;
    }
    const scannedTable = (scannedUrl.searchParams.get('table') || '').trim().slice(0, 32);
    if (scannedUrl.origin !== location.origin || scannedUrl.pathname !== location.pathname || !scannedTable) {
      scannerStatus.textContent = 'Ce QR code ne correspond pas à une table de ce restaurant.';
      return;
    }
    const targetUrl = new URL(location.href);
    targetUrl.search = '';
    targetUrl.searchParams.set('table', scannedTable);
    location.assign(targetUrl.href);
  }

  async function scanForQr() {
    if (!scannerRunning) return;
    try {
      if (scannerVideo.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
        const codes = await qrDetector.detect(scannerVideo);
        if (!scannerRunning) return;
        if (codes.length) {
          const value = codes[0].rawValue;
          stopCameraScanner();
          openScannedTable(value);
          return;
        }
      }
      scannerTimer = setTimeout(scanForQr, 250);
    } catch (error) {
      stopCameraScanner();
      scannerStatus.textContent = 'Le scan a échoué. Vérifiez la caméra puis réessayez.';
      console.error('Lecture du QR code impossible.', error);
    }
  }

  async function startCameraScanner() {
    if (!navigator.mediaDevices || typeof navigator.mediaDevices.getUserMedia !== 'function') {
      scannerStatus.textContent = 'La caméra nécessite une page sécurisée en HTTPS ou localhost.';
      return;
    }
    if (typeof window.BarcodeDetector !== 'function' ||
        typeof window.BarcodeDetector.getSupportedFormats !== 'function') {
      scannerStatus.textContent = 'Le scan caméra n’est pas pris en charge par ce navigateur.';
      return;
    }
    try {
      const formats = await window.BarcodeDetector.getSupportedFormats();
      if (!formats.includes('qr_code')) {
        scannerStatus.textContent = 'Ce navigateur ne prend pas en charge les QR codes par caméra.';
        return;
      }
      qrDetector = new window.BarcodeDetector({ formats: ['qr_code'] });
      scannerStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: 'environment' } },
        audio: false
      });
      scannerVideo.srcObject = scannerStream;
      await scannerVideo.play();
      scannerRunning = true;
      scannerFrame.classList.add('is-active');
      startScanner.hidden = true;
      stopScanner.hidden = false;
      scannerStatus.textContent = 'Caméra active — placez le QR code de la table dans le cadre.';
      scanForQr();
    } catch (error) {
      stopCameraScanner();
      scannerStatus.textContent = error.name === 'NotAllowedError'
        ? 'Autorisez l’accès à la caméra pour scanner le QR code.'
        : 'Impossible d’activer la caméra. Vérifiez les autorisations puis réessayez.';
      console.error('Activation de la caméra impossible.', error);
    }
  }

  if (table) {
    setTable(table);
    tableEntry.hidden = true;
    tableHero.hidden = false;
    tableMain.hidden = false;
    cartPanel.hidden = false;
    mobileNav.hidden = false;
  } else {
    tableLabel.textContent = 'Démo';
    guestStatus.textContent = 'Votre prénom démo sera ajouté automatiquement à la table.';
    scannerStatus.textContent = 'Scannez le QR de votre table ou ouvrez la démo pour tester.';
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
    stopCameraScanner();
    setTable('DEMO');
    tableEntry.hidden = true;
    tableHero.hidden = false;
    tableMain.hidden = false;
    cartPanel.hidden = false;
    mobileNav.hidden = false;
    state = loadState();
    restoreGuest();
    guestName = 'Client démo';
    guestNameInput.value = guestName;
    state.guests[guestId] = { id: guestId, name: guestName, seenAt: Date.now() };
    if (saveState()) {
      guestStatus.textContent = 'Vous découvrez le menu en tant que Client démo.';
      render();
    }
  }
  startScanner.addEventListener('click', startCameraScanner);
  stopScanner.addEventListener('click', () => {
    stopCameraScanner();
    scannerStatus.textContent = 'Scan arrêté.';
  });
  openDemo.addEventListener('click', startDemoTable);
  window.addEventListener('pagehide', stopCameraScanner);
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
  mobileNav.addEventListener('click', event => {
    const button = event.target.closest('[data-screen]');
    if (!button) return;
    const screen = button.dataset.screen;
    tableMain.dataset.activeScreen = screen;
    mobileNav.querySelectorAll('[data-screen]').forEach(item => {
      const active = item === button;
      item.classList.toggle('active', active);
      if (active) item.setAttribute('aria-current', 'page');
      else item.removeAttribute('aria-current');
    });
    setCartOpen(screen === 'cart');
    const destinations = {
      menu: document.querySelector('#menu'),
      orders: document.querySelector('#ordersTitle'),
      cart: cartPanel,
      table: document.querySelector('.table-welcome')
    };
    destinations[screen].scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  dishList.addEventListener('click', event => {
    const card = event.target.closest('[data-dish]');
    if (!card) return;
    openDish(Number(card.dataset.dish));
  });
  detailImage.addEventListener('error', () => detailImageWrap.classList.add('image-fallback'));
  closeDish.addEventListener('click', closeDishDialog);
  dishDialog.addEventListener('click', event => {
    if (event.target === dishDialog) closeDishDialog();
  });
  accompanimentOptions.addEventListener('change', event => {
    if (event.target.name !== 'accompaniment') return;
    const choice = (selectedDish.accompaniments || []).find(option => option.id === event.target.value);
    if (!choice) return;
    if (event.target.checked) selectedAccompaniments.push(choice);
    else selectedAccompaniments = selectedAccompaniments.filter(option => option.id !== choice.id);
    updateDetailPrice();
  });
  document.querySelector('#detailMinus').addEventListener('click', () => {
    if (selectedQuantity > 1) selectedQuantity--;
    updateDetailPrice();
  });
  document.querySelector('#detailPlus').addEventListener('click', () => {
    selectedQuantity++;
    updateDetailPrice();
  });
  detailAdd.addEventListener('click', () => {
    if (!guestId || !state.guests[guestId]) {
      closeDishDialog();
      guestNameInput.focus();
      showToast('Indiquez votre prénom pour commencer.');
      return;
    }
    const accompaniments = (selectedDish.accompaniments || [])
      .filter(option => selectedAccompaniments.some(selected => selected.id === option.id));
    const key = `${selectedDish.id}:${accompaniments.map(option => option.id).sort().join('+') || 'none'}`;
    const existing = cart.find(line => line.key === key);
    if (existing) {
      existing.quantity += selectedQuantity;
    } else {
      cart.push({
        key,
        dishId: selectedDish.id,
        quantity: selectedQuantity,
        accompaniments
      });
    }
    closeDishDialog();
    renderCart();
    showToast('Plat ajouté au panier.');
  });
  cartToggle.addEventListener('click', () => setCartOpen(cartDetails.hidden));
  closeCart.addEventListener('click', () => setCartOpen(false));
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (!dishDialog.hidden) closeDishDialog();
    setCartOpen(false);
  });
  cartItems.addEventListener('click', event => {
    const button = event.target.closest('[data-change]');
    if (!button) return;
    const line = cart.find(item => item.key === button.dataset.key);
    if (!line) return;
    line.quantity += Number(button.dataset.change);
    if (line.quantity <= 0) cart = cart.filter(item => item !== line);
    renderCart();
  });

  sendOrder.addEventListener('click', () => {
    if (!guestId || !state.guests[guestId]) {
      showToast('Indiquez votre prénom pour envoyer la commande.');
      return;
    }
    const items = cart.filter(line => line.quantity > 0).map(line => {
      const dish = dishes.find(item => item.id === line.dishId);
      const accompanimentPrice = line.accompaniments.reduce((sum, option) => sum + option.price, 0);
      return {
        id: dish.id,
        name: dish.name,
        quantity: line.quantity,
        basePrice: dish.price,
        accompanimentPrice,
        unitPrice: dish.price + accompanimentPrice,
        accompaniments: line.accompaniments,
        accompaniment: line.accompaniments.map(option => option.name).join(', ')
      };
    });
    if (!items.length) return;
    const total = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
    const order = { id: newId(), guestId, name: guestName, items, total, createdAt: new Date().toISOString() };
    state.orders.push(order);
    if (!saveState()) {
      state.orders.pop();
      return;
    }
    cart = [];
    setCartOpen(false);
    render();
    showToast('Commande enregistrée pour cette table.');
  });

  ordersList.addEventListener('click', event => {
    const button = event.target.closest('[data-cancel-order]');
    if (!button) return;
    const index = state.orders.findIndex(order => order.id === button.dataset.cancelOrder);
    if (index < 0) return;
    const order = state.orders[index];
    const canCancel = order.guestId === guestId || (!order.guestId && order.name === guestName);
    if (!canCancel) return;
    if (!window.confirm(`Annuler votre commande de ${money(order.total)} ?`)) return;
    state.orders.splice(index, 1);
    if (!saveState()) {
      state.orders.splice(index, 0, order);
      renderOrders();
      showToast('Impossible d’annuler la commande.');
      return;
    }
    renderOrders();
    showToast('Commande annulée.');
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
