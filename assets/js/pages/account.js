/* ==========================================================================
   Customer account
   ========================================================================== */

(function () {
  'use strict';

  if (window.A && window.A.ready) setTimeout(init, 0); else document.addEventListener('aurelle:ready', init, { once: true });

  function init() {
    const host = document.getElementById('account-app');
    if (!host || !window.A) return;
    const A = window.A;
    const D = A.data;
    const defaultAddresses = [
      { id: 'a1', label: 'Home', name: 'Jordan Avery', line1: '48 Bleecker Street', line2: 'Apt 4B', city: 'Islamabad', region: 'Islamabad Capital Territory', postal: '44000', country: 'United States', phone: '+92 307 6987496', default: true },
      { id: 'a2', label: 'Studio', name: 'Jordan Avery', line1: '11 Mercer Street', line2: 'Floor 3', city: 'Islamabad', region: 'Islamabad Capital Territory', postal: '44000', country: 'United States', phone: '+92 300 1234567', default: false }
    ];
    const state = { tab: A.params().get('tab') || 'overview', editingAddress: null };

    if (!A.user.get()) {
      host.innerHTML = `<div class="container">
        <div class="account-signin">
          <span class="account-signin-icon">${A.icon('user', 'icon--xl')}</span>
          <h1 class="account-signin-title">Your account, when you are ready.</h1>
          <p class="account-signin-text">Sign in to see orders, addresses, saved objects and settings. The demo accepts any valid email and an 8+ character password.</p>
          <div class="row gap-2 wrap center"><a class="btn btn--primary" href="login.html?next=account.html">Sign in</a><a class="btn btn--outline" href="register.html">Create an account</a></div>
        </div>
      </div>`;
      return;
    }

    const user = () => A.user.get();
    const initials = () => user().name.split(' ').map((n) => n[0]).slice(0, 2).join('').toUpperCase();
    const orders = () => A.orders.all().slice().sort((a, b) => b.date.localeCompare(a.date));
    const statusClass = (status) => status === 'Delivered' ? 'status--delivered' : status === 'Shipped' ? 'status--shipped' : status === 'Cancelled' ? 'status--cancelled' : 'status--processing';

    const tabs = [
      { id: 'overview', label: 'Overview', icon: 'home' },
      { id: 'orders', label: 'Orders', icon: 'package' },
      { id: 'addresses', label: 'Addresses', icon: 'pin' },
      { id: 'wishlist', label: 'Wishlist', icon: 'heart' },
      { id: 'settings', label: 'Settings', icon: 'settings' }
    ];

    const render = () => {
      const u = user();
      const addresses = A.storage.get('addresses', defaultAddresses);
      const notifications = A.storage.get('notifications', { orders: true, new: true, journal: false });
      const allOrders = orders();
      const wishlistItems = A.wishlist.items();
      host.innerHTML = `<div class="container">
        <nav class="breadcrumbs" aria-label="Breadcrumb"><a href="index.html">Home</a>${A.icon('chevron-right')}<span aria-current="page">Account</span></nav>
        <div class="account">
          <aside class="account-side">
            <div class="account-user"><span class="account-avatar">${initials()}</span><div><p class="account-user-name">${A.escape(u.name)}</p><p class="account-user-email">${A.escape(u.email)}</p></div></div>
            <nav class="account-nav" aria-label="Account navigation">
              ${tabs.map((t) => `<button class="account-nav-link ${state.tab === t.id ? 'is-active' : ''}" type="button" data-account-tab="${t.id}" ${state.tab === t.id ? 'aria-current="page"' : ''}>${A.icon(t.icon)} ${t.label}</button>`).join('')}
              <button class="account-nav-link account-nav-link--danger" type="button" data-sign-out>${A.icon('logout')} Sign out</button>
            </nav>
          </aside>
          <div class="account-main">
            <div class="account-head">
              <div><span class="eyebrow">${state.tab === 'overview' ? 'Good to see you' : 'Your account'}</span><h1 class="account-head-title">${state.tab === 'overview' ? 'Hello, ' + A.escape(u.name.split(' ')[0]) + '.' : tabs.find((t) => t.id === state.tab).label}</h1><p class="account-head-sub">${state.tab === 'overview' ? 'A quiet place for the things you have bought, saved and are waiting for.' : 'Manage the details that make checkout faster.'}</p></div>
              ${state.tab === 'orders' ? `<a class="btn btn--outline btn--sm" href="order-tracking.html">Track an order</a>` : ''}
              ${state.tab === 'wishlist' ? `<a class="btn btn--outline btn--sm" href="wishlist.html">Open wishlist</a>` : ''}
            </div>
            <div class="account-panel is-active" data-account-panel>
              ${panel(state.tab, { u, addresses, notifications, allOrders, wishlistItems })}
            </div>
          </div>
        </div>
      </div>`;

      if (state.editingAddress) {
        const form = A.$('[data-address-form]', host);
        if (form) form.scrollIntoView({ block: 'center', behavior: 'smooth' });
      }
    };

    const panel = (tab, data) => {
      const { u, addresses, notifications, allOrders, wishlistItems } = data;
      if (tab === 'overview') {
        const latest = allOrders[0];
        const defaultAddress = addresses.find((a) => a.default) || addresses[0];
        return `
          <div class="account-stats">
            <div class="account-stat"><strong>${allOrders.length}</strong><span>Orders</span></div>
            <div class="account-stat"><strong>${wishlistItems.length}</strong><span>Saved objects</span></div>
            <div class="account-stat"><strong>${allOrders.reduce((s, o) => s + Math.round(o.total), 0).toLocaleString()}</strong><span>Circle points</span></div>
          </div>
          ${latest ? `<div class="account-card">
            <div class="account-card-head"><h2 class="account-card-title">Latest order</h2><a class="small underline-link" href="order-details.html?order=${latest.id}">View details</a></div>
            <div class="order-row">
              <div class="order-row-media">${latest.items.slice(0, 3).map((it) => { const p = A.product(it.productId); return p ? `<img src="${A.productArt(p, 0, 0)}" alt="">` : ''; }).join('')}</div>
              <div><p class="order-row-id">${latest.id}</p><p class="order-row-meta">${A.formatDate(latest.date)} · ${latest.items.reduce((s, i) => s + i.qty, 0)} items</p><p class="status ${statusClass(latest.status)}" style="margin-top:4px">${latest.status}</p></div>
              <p class="order-row-price">${A.money(latest.total)}</p>
              <div class="order-row-actions"><a class="btn btn--outline btn--sm" href="order-details.html?order=${latest.id}">View</a><a class="btn btn--outline btn--sm" href="order-tracking.html">Track</a></div>
            </div>
          </div>` : ''}
          <div class="address-grid">
            <div class="address-card is-default">
              <div class="address-card-label">${A.icon('pin', 'icon--sm')} Default address <span class="badge badge--soft">Home</span></div>
              <p>${defaultAddress ? A.escape(defaultAddress.name) : A.escape(u.name)}</p>
              <p class="small muted">${defaultAddress ? A.escape(defaultAddress.line1) + (defaultAddress.line2 ? ', ' + A.escape(defaultAddress.line2) : '') + '<br>' + A.escape(defaultAddress.city) + ', ' + A.escape(defaultAddress.region) + ' ' + A.escape(defaultAddress.postal) : 'No address saved yet.'}</p>
              <div class="address-card-actions"><button type="button" data-account-tab="addresses">Manage addresses</button></div>
            </div>
            <div class="address-card">
              <div class="address-card-label">${A.icon('mail', 'icon--sm')} Contact</div>
              <p>${A.escape(u.email)}</p>
              <p class="small muted">${A.storage.get('phone', '') || 'Add a phone number in settings'}</p>
              <div class="address-card-actions"><button type="button" data-account-tab="settings">Edit details</button></div>
            </div>
          </div>
          <section class="section section--tight" style="padding-bottom:0">
            <div class="section-head"><div><span class="eyebrow">Picked for you</span><h2 class="section-head-title" style="font-size:var(--text-xl)">Because you have good taste.</h2></div><a class="text-btn" href="shop.html">Shop all ${A.icon('arrow-right', 'icon--sm')}</a></div>
            <div class="product-grid product-grid--3">${D.products.filter((p) => p.tags.includes('bestseller')).slice(0, 3).map((p) => A.productCard(p)).join('')}</div>
          </section>`;
      }

      if (tab === 'orders') {
        return allOrders.length ? `<div class="account-card">
          ${allOrders.map((o) => `<div class="order-row">
            <div class="order-row-media">${o.items.slice(0, 3).map((it) => { const p = A.product(it.productId); return p ? `<img src="${A.productArt(p, 0, 0)}" alt="">` : ''; }).join('')}</div>
            <div><p class="order-row-id">${o.id}</p><p class="order-row-meta">${A.formatDate(o.date)} · ${o.items.reduce((s, i) => s + i.qty, 0)} items · ${A.money(o.total)}</p><p class="status ${statusClass(o.status)}" style="margin-top:4px">${o.status}</p></div>
            <p class="order-row-price">${A.money(o.total)}</p>
            <div class="order-row-actions">
              <a class="btn btn--outline btn--sm" href="order-details.html?order=${o.id}">Details</a>
              ${o.status !== 'Delivered' ? '<a class="btn btn--outline btn--sm" href="order-tracking.html">Track</a>' : ''}
              <button class="btn btn--outline btn--sm" type="button" data-reorder="${o.id}">Buy again</button>
            </div>
          </div>`).join('')}
        </div>` : A.emptyState({ icon: 'package', title: 'No orders yet.', text: 'When you order something it will appear here, with tracking and easy reordering.', actions: '<a class="btn btn--primary" href="shop.html">Start shopping</a>' });
      }

      if (tab === 'addresses') {
        const editing = state.editingAddress;
        const editAddr = editing && editing !== 'new' ? addresses.find((a) => a.id === editing) : null;
        return `<div class="address-grid">
          ${addresses.map((a) => `<div class="address-card ${a.default ? 'is-default' : ''}">
            <div class="address-card-label">${A.icon('pin', 'icon--sm')} ${A.escape(a.label)} ${a.default ? '<span class="badge badge--soft">Default</span>' : ''}</div>
            <p>${A.escape(a.name)}</p>
            <p class="small muted">${A.escape(a.line1)}${a.line2 ? ', ' + A.escape(a.line2) : ''}<br>${A.escape(a.city)}, ${A.escape(a.region)} ${A.escape(a.postal)}<br>${A.escape(a.country)}${a.phone ? '<br>' + A.escape(a.phone) : ''}</p>
            <div class="address-card-actions"><button type="button" data-edit-address="${a.id}">Edit</button>${a.default ? '' : `<button type="button" data-default-address="${a.id}">Make default</button>`}<button type="button" data-delete-address="${a.id}">Delete</button></div>
          </div>`).join('')}
          ${editing ? '' : `<button class="address-add" type="button" data-edit-address="new">${A.icon('plus')} Add a new address</button>`}
        </div>
        ${editing ? `<div class="account-card" style="margin-top:16px">
          <h2 class="account-card-title" style="margin-bottom:14px">${editAddr ? 'Edit address' : 'New address'}</h2>
          <form data-address-form novalidate>
            <div class="form-grid">
              <div class="field"><label class="field-label">Label</label><input class="input" name="label" value="${editAddr ? A.escape(editAddr.label) : 'Home'}" placeholder="Home, Studio…"></div>
              <div class="field"><label class="field-label">Full name</label><input class="input" name="name" value="${editAddr ? A.escape(editAddr.name) : A.escape(u.name)}" placeholder="Your full name"><p class="field-error">Name is required.</p></div>
              <div class="field span-2"><label class="field-label">Address</label><input class="input" name="line1" value="${editAddr ? A.escape(editAddr.line1) : ''}" placeholder="Street address"><p class="field-error">Address is required.</p></div>
              <div class="field span-2"><label class="field-label">Apartment, suite <span class="muted">(optional)</span></label><input class="input" name="line2" value="${editAddr ? A.escape(editAddr.line2 || '') : ''}" placeholder="Apartment, suite, etc. (optional)"></div>
              <div class="field"><label class="field-label">City</label><input class="input" name="city" value="${editAddr ? A.escape(editAddr.city) : ''}" placeholder="City"><p class="field-error">City is required.</p></div>
              <div class="field"><label class="field-label">State / region</label><input class="input" name="region" value="${editAddr ? A.escape(editAddr.region) : ''}" placeholder="State / region"><p class="field-error">Region is required.</p></div>
              <div class="field"><label class="field-label">Postal code</label><input class="input" name="postal" value="${editAddr ? A.escape(editAddr.postal) : ''}" placeholder="Postal code"><p class="field-error">Postal code is required.</p></div>
              <div class="field"><label class="field-label">Country</label><select class="select" name="country">${['United States', 'Canada', 'United Kingdom', 'Denmark', 'Germany', 'France', 'Japan', 'Australia'].map((c) => `<option ${editAddr && editAddr.country === c ? 'selected' : ''}>${c}</option>`).join('')}</select></div>
              <div class="field span-2"><label class="field-label">Phone <span class="muted">(optional)</span></label><input class="input" name="phone" value="${editAddr ? A.escape(editAddr.phone || '') : ''}" placeholder="+92 307 6987496"></div>
            </div>
            <label class="check" style="margin-top:14px"><input type="checkbox" name="default" ${editAddr && editAddr.default ? 'checked' : ''}><span class="check-box">${A.icon('check')}</span> Make this my default address</label>
            <div class="row gap-2" style="margin-top:16px"><button class="btn btn--primary btn--sm" type="submit">Save address</button><button class="btn btn--ghost btn--sm" type="button" data-cancel-address>Cancel</button></div>
          </form>
        </div>` : ''}`;
      }

      if (tab === 'wishlist') {
        return wishlistItems.length ? `<div class="product-grid product-grid--3">${wishlistItems.map((p) => A.productCard(p)).join('')}</div>` : A.emptyState({ icon: 'heart', title: 'Nothing saved yet.', text: 'Tap the heart on an object and it will appear here.', actions: '<a class="btn btn--primary" href="shop.html">Browse objects</a>' });
      }

      if (tab === 'settings') {
        return `
          <div class="account-card">
            <h2 class="account-card-title" style="margin-bottom:14px">Profile</h2>
            <form data-profile-form novalidate>
              <div class="settings-grid">
                <div class="field"><label class="field-label">Full name</label><input class="input" name="name" value="${A.escape(u.name)}" placeholder="Your full name"><p class="field-error">Name is required.</p></div>
                <div class="field"><label class="field-label">Email</label><input class="input" name="email" type="email" value="${A.escape(u.email)}" placeholder="you@example.com"><p class="field-error">Enter a valid email.</p></div>
                <div class="field"><label class="field-label">Phone</label><input class="input" name="phone" type="tel" value="${A.escape(A.storage.get('phone', ''))}" placeholder="+92 307 6987496"></div>
                <div class="field"><label class="field-label">Date of birth <span class="muted">(optional)</span></label><input class="input" name="birthday" type="date" value="${A.escape(A.storage.get('birthday', ''))}"></div>
              </div>
              <button class="btn btn--primary btn--sm" type="submit" style="margin-top:14px">Save changes</button>
            </form>
          </div>
          <div class="account-card">
            <h2 class="account-card-title" style="margin-bottom:14px">Password</h2>
            <form data-password-form novalidate>
              <div class="settings-grid">
                <div class="field"><label class="field-label">Current password</label><input class="input" name="current" type="password" autocomplete="current-password" placeholder="Current password"><p class="field-error">Enter your current password.</p></div>
                <div class="field"><label class="field-label">New password</label><input class="input" name="next" type="password" autocomplete="new-password" placeholder="New password"><p class="field-error">Use at least 8 characters.</p></div>
                <div class="field"><label class="field-label">Confirm new password</label><input class="input" name="confirm" type="password" autocomplete="new-password" placeholder="Repeat password"><p class="field-error">Passwords do not match.</p></div>
              </div>
              <button class="btn btn--primary btn--sm" type="submit" style="margin-top:14px">Update password</button>
            </form>
          </div>
          <div class="account-card">
            <h2 class="account-card-title" style="margin-bottom:8px">Preferences</h2>
            <div class="settings-row"><div><p class="settings-row-title">Appearance</p><p class="settings-row-text">Choose how Aurelle looks on this device.</p></div><div class="theme-choice"><button type="button" data-theme-choice="light" class="${A.theme() === 'light' ? 'is-active' : ''}">${A.icon('sun', 'icon--sm')} Light</button><button type="button" data-theme-choice="dark" class="${A.theme() === 'dark' ? 'is-active' : ''}">${A.icon('moon', 'icon--sm')} Dark</button></div></div>
            <div class="settings-row"><div><p class="settings-row-title">Order updates</p><p class="settings-row-text">Dispatch, delivery and tracking notes.</p></div><label class="switch"><input type="checkbox" data-notification="orders" ${notifications.orders ? 'checked' : ''}><span class="switch-track"></span></label></div>
            <div class="settings-row"><div><p class="settings-row-title">New collections</p><p class="settings-row-text">A note when something new arrives.</p></div><label class="switch"><input type="checkbox" data-notification="new" ${notifications.new ? 'checked' : ''}><span class="switch-track"></span></label></div>
            <div class="settings-row"><div><p class="settings-row-title">The journal</p><p class="settings-row-text">Occasional stories, twice a month.</p></div><label class="switch"><input type="checkbox" data-notification="journal" ${notifications.journal ? 'checked' : ''}><span class="switch-track"></span></label></div>
          </div>
          <div class="account-card" style="border-color:var(--danger)">
            <h2 class="account-card-title" style="margin-bottom:8px">Account</h2>
            <div class="settings-row"><div><p class="settings-row-title">Sign out</p><p class="settings-row-text">You can sign back in any time.</p></div><button class="btn btn--outline btn--sm" type="button" data-sign-out>Sign out</button></div>
            <div class="settings-row"><div><p class="settings-row-title">Delete account</p><p class="settings-row-text">Removes your account from this browser. This cannot be undone.</p></div><button class="btn btn--danger btn--sm" type="button" data-delete-account>Delete</button></div>
          </div>`;
      }
      return '';
    };

    host.addEventListener('click', (e) => {
      const t = e.target;
      const tab = t.closest('[data-account-tab]');
      if (tab) { state.tab = tab.dataset.accountTab; state.editingAddress = null; A.setParams({ tab: state.tab }); render(); window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
      if (t.closest('[data-sign-out]')) { A.user.clear(); A.toast('Signed out. See you soon.', { type: 'info' }); setTimeout(() => { window.location.href = 'index.html'; }, 300); return; }
      const edit = t.closest('[data-edit-address]');
      if (edit) { state.editingAddress = edit.dataset.editAddress; render(); return; }
      if (t.closest('[data-cancel-address]')) { state.editingAddress = null; render(); return; }
      const del = t.closest('[data-delete-address]');
      if (del) {
        if (!window.confirm('Remove this address?')) return;
        const addresses = A.storage.get('addresses', defaultAddresses).filter((a) => a.id !== del.dataset.deleteAddress);
        A.storage.set('addresses', addresses);
        A.toast('Address removed', { type: 'info' });
        render();
        return;
      }
      const def = t.closest('[data-default-address]');
      if (def) {
        const addresses = A.storage.get('addresses', defaultAddresses).map((a) => Object.assign({}, a, { default: a.id === def.dataset.defaultAddress }));
        A.storage.set('addresses', addresses);
        A.toast('Default address updated');
        render();
        return;
      }
      const reorder = t.closest('[data-reorder]');
      if (reorder) {
        const order = A.orders.find(reorder.dataset.reorder);
        if (order) { order.items.forEach((it) => A.cart.add(it.productId, { qty: it.qty, color: it.color, size: it.size })); A.toast('Items added back to your bag'); }
        return;
      }
      if (t.closest('[data-delete-account]')) {
        if (window.confirm('Delete your account from this browser? This cannot be undone.')) {
          A.user.clear();
          A.storage.remove('orders');
          A.toast('Account deleted', { type: 'info' });
          setTimeout(() => { window.location.href = 'index.html'; }, 300);
        }
      }
    });

    host.addEventListener('submit', (e) => {
      const form = e.target;
      if (form.matches('[data-address-form]')) {
        e.preventDefault();
        const data = new FormData(form);
        const fields = { label: data.get('label'), name: data.get('name'), line1: data.get('line1'), line2: data.get('line2'), city: data.get('city'), region: data.get('region'), postal: data.get('postal'), country: data.get('country'), phone: data.get('phone') };
        let valid = true;
        ['name', 'line1', 'city', 'region', 'postal'].forEach((key) => {
          const input = form.querySelector(`[name="${key}"]`);
          const ok = String(fields[key] || '').trim().length > 0;
          input.closest('.field').classList.toggle('is-invalid', !ok);
          if (!ok) valid = false;
        });
        if (!valid) return;
        const addresses = A.storage.get('addresses', defaultAddresses);
        const isDefault = form.querySelector('[name="default"]').checked;
        if (isDefault) addresses.forEach((a) => { a.default = false; });
        if (state.editingAddress === 'new') addresses.push(Object.assign({ id: 'a' + Date.now(), default: isDefault || !addresses.length }, fields));
        else {
          const idx = addresses.findIndex((a) => a.id === state.editingAddress);
          if (idx > -1) addresses[idx] = Object.assign({}, addresses[idx], fields, { default: isDefault });
        }
        A.storage.set('addresses', addresses);
        state.editingAddress = null;
        A.toast('Address saved');
        render();
        return;
      }
      if (form.matches('[data-profile-form]')) {
        e.preventDefault();
        const data = new FormData(form);
        const name = String(data.get('name') || '').trim();
        const email = String(data.get('email') || '').trim();
        let valid = true;
        const nameInput = form.querySelector('[name="name"]');
        const emailInput = form.querySelector('[name="email"]');
        nameInput.closest('.field').classList.toggle('is-invalid', !name);
        emailInput.closest('.field').classList.toggle('is-invalid', !A.isEmail(email));
        if (!name || !A.isEmail(email)) valid = false;
        if (!valid) return;
        const u = user();
        A.user.set(Object.assign({}, u, { name, email }));
        A.storage.set('phone', String(data.get('phone') || ''));
        A.storage.set('birthday', String(data.get('birthday') || ''));
        A.toast('Profile updated');
        render();
        return;
      }
      if (form.matches('[data-password-form]')) {
        e.preventDefault();
        const data = new FormData(form);
        const current = form.querySelector('[name="current"]');
        const next = form.querySelector('[name="next"]');
        const confirm = form.querySelector('[name="confirm"]');
        current.closest('.field').classList.toggle('is-invalid', !current.value);
        next.closest('.field').classList.toggle('is-invalid', next.value.length < 8);
        confirm.closest('.field').classList.toggle('is-invalid', confirm.value !== next.value);
        if (!current.value || next.value.length < 8 || confirm.value !== next.value) return;
        A.toast('Password updated');
        form.reset();
      }
    });

    host.addEventListener('change', (e) => {
      if (e.target.matches('[data-notification]')) {
        const notifications = A.storage.get('notifications', { orders: true, new: true, journal: false });
        notifications[e.target.dataset.notification] = e.target.checked;
        A.storage.set('notifications', notifications);
        A.toast('Preferences saved', { type: 'info' });
      }
    });

    A.on('wishlist:change', () => { if (state.tab === 'wishlist') render(); });
    const prerendered = document.querySelector('main').dataset.prerendered === 'true';
    if (!prerendered || A.user.get()) render();
  }
})();
