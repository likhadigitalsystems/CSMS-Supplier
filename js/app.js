/* CSMS Application Logic */

(function () {
  'use strict';

  // Mutable app state (deep copy of sample data)
  const state = JSON.parse(JSON.stringify(CSMS_DATA));
  state.currentPage = 'dashboard';
  state.ordersTab = 'salesOrders';
  state.inventoryFilter = 'all';
  state.ordersFilter = 'all';
  state.searchQuery = '';
  state.selectedCustomer = null;
  state.activeChatChannel = 'ch-mgmt';
  state.commTab = 'chat';
  state.chatMobileFocus = false;

  const NAV_ITEMS = [
    { id: 'dashboard', label: 'Dashboard', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
    { id: 'inventory', label: 'Inventory', icon: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4' },
    { id: 'customers', label: 'Customers', icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z' },
    { id: 'orders', label: 'Orders', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2' },
    { id: 'quotations', label: 'Quotations', icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' },
    { id: 'invoices', label: 'Invoices', icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
    { id: 'deliveries', label: 'Deliveries', icon: 'M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0' },
    { id: 'payments', label: 'Payments', icon: 'M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z' },
    { id: 'employees', label: 'Employees', icon: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z' },
    { id: 'communication', label: 'Communication', icon: 'M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z' },
    { id: 'reports', label: 'Reports', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' },
    { id: 'settings', label: 'Settings', icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z' }
  ];

  const PAGE_TITLES = Object.fromEntries(NAV_ITEMS.map(n => [n.id, n.label]));

  // ===== Utilities =====
  function $(sel) { return document.querySelector(sel); }
  function $$(sel) { return document.querySelectorAll(sel); }

  function formatCurrency(n) {
    return new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' }).format(n);
  }

  const EMPLOYEE_ROLES = ['Owner', 'Manager', 'Sales Agent', 'Warehouse Staff', 'Driver', 'Accountant'];
  const EMPLOYEE_DEPARTMENTS = ['Management', 'Operations', 'Sales', 'Delivery', 'Warehouse', 'Finance'];
  const EMPLOYEE_STATUSES = ['Active', 'On Leave'];

  function formatPhonePH(phone) {
    const digits = String(phone).replace(/\D/g, '');
    let local = digits;
    if (local.startsWith('63')) local = local.slice(2);
    if (local.startsWith('0')) local = local.slice(1);
    if (local.length === 10 && local.startsWith('9')) {
      return '+63 ' + local.slice(0, 3) + ' ' + local.slice(3, 6) + ' ' + local.slice(6);
    }
    return phone;
  }

  function employeeFormFields(emp) {
    const whOptions = ['N/A', 'All Locations', ...state.warehouses.map(w => w.name), 'Route 3, Route 2', 'Route 5, Route 3', 'Route 7, Route 8'];
    const uniqueWh = [...new Set(whOptions)];
    return `
      <div class="form-group"><label>Full Name</label><input type="text" id="emp-name" value="${emp ? emp.name : ''}"></div>
      <div class="form-row">
        <div class="form-group"><label>Role</label>
          <select id="emp-role">${EMPLOYEE_ROLES.map(r => `<option value="${r}" ${emp && emp.role === r ? 'selected' : ''}>${r}</option>`).join('')}</select>
        </div>
        <div class="form-group"><label>Department</label>
          <select id="emp-dept">${EMPLOYEE_DEPARTMENTS.map(d => `<option value="${d}" ${emp && emp.department === d ? 'selected' : ''}>${d}</option>`).join('')}</select>
        </div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Warehouse / Route</label>
          <select id="emp-warehouse">${uniqueWh.map(w => `<option value="${w}" ${emp && emp.warehouse === w ? 'selected' : ''}>${w}</option>`).join('')}</select>
        </div>
        <div class="form-group"><label>Status</label>
          <select id="emp-status">${EMPLOYEE_STATUSES.map(s => `<option value="${s}" ${emp && emp.status === s ? 'selected' : ''}>${s}</option>`).join('')}</select>
        </div>
      </div>
      <div class="form-group"><label>Phone (PH)</label><input type="tel" id="emp-phone" placeholder="+63 9XX XXX XXXX" value="${emp ? emp.phone : ''}"></div>`;
  }

  function readEmployeeForm() {
    const name = $('#emp-name').value.trim();
    if (!name) return null;
    const rawPhone = $('#emp-phone').value.trim();
    if (!rawPhone) return { error: 'Phone number required' };
    const phone = formatPhonePH(rawPhone);
    if (!/^\+63 9\d{2} \d{3} \d{4}$/.test(phone)) {
      return { error: 'Enter a valid PH mobile number (e.g. +63 917 123 4567)' };
    }
    return {
      name,
      role: $('#emp-role').value,
      department: $('#emp-dept').value,
      warehouse: $('#emp-warehouse').value,
      status: $('#emp-status').value,
      phone
    };
  }

  function badgeClass(status) {
    if (!status) return 'badge-secondary';
    const s = status.toLowerCase().replace(/\s+/g, '-');
    const map = {
      'in-stock': 'badge-in-stock', 'low-stock': 'badge-low-stock', 'out-of-stock': 'badge-out-of-stock',
      'paid': 'badge-paid', 'partially-paid': 'badge-partially-paid', 'overdue': 'badge-overdue', 'unpaid': 'badge-unpaid',
      'confirmed': 'badge-confirmed', 'preparing': 'badge-preparing', 'delivered': 'badge-delivered',
      'cancelled': 'badge-cancelled', 'draft': 'badge-draft', 'pending-approval': 'badge-pending-approval',
      'out-for-delivery': 'badge-out-for-delivery', 'scheduled': 'badge-scheduled', 'loading': 'badge-loading',
      'in-transit': 'badge-in-transit', 'failed-delivery': 'badge-failed-delivery',
      'sent': 'badge-sent', 'accepted': 'badge-accepted', 'rejected': 'badge-rejected', 'pending': 'badge-pending',
      'completed': 'badge-completed', 'active': 'badge-active', 'inactive': 'badge-inactive', 'on-leave': 'badge-on-leave'
    };
    return 'badge ' + (map[s] || 'badge-secondary');
  }

  function showToast(message, type = 'success') {
    const container = $('#toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast ' + type;
    toast.innerHTML = `<span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3500);
  }

  function showModal(title, bodyHtml, footerHtml) {
    const root = $('#modal-root');
    root.innerHTML = `
      <div class="modal-overlay" id="modal-overlay">
        <div class="modal">
          <div class="modal-header">
            <h3>${title}</h3>
            <button class="modal-close" data-action="close-modal">&times;</button>
          </div>
          <div class="modal-body">${bodyHtml}</div>
          ${footerHtml ? `<div class="modal-footer">${footerHtml}</div>` : ''}
        </div>
      </div>`;
    root.querySelectorAll('[data-action="close-modal"]').forEach(btn => { btn.onclick = closeModal; });
    root.querySelector('#modal-overlay').onclick = (e) => { if (e.target.id === 'modal-overlay') closeModal(); };
  }

  function closeModal() { $('#modal-root').innerHTML = ''; }

  function updateStockStatus(product) {
    if (product.stock === 0) product.status = 'Out of Stock';
    else if (product.stock <= product.reorderLevel) product.status = 'Low Stock';
    else product.status = 'In Stock';
  }

  function svgIcon(path) {
    return `<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="${path}"/></svg>`;
  }

  /* Mobile card helpers */
  function mcRow(label, value) {
    return `<div class="data-card-row"><span class="data-card-label">${label}</span><span class="data-card-value">${value}</span></div>`;
  }

  function dataCard({ title, subtitle = '', badges = '', rows = '', actions = '' }) {
    return `<div class="data-card">
      <div class="data-card-header">
        <div><div class="data-card-title">${title}</div>${subtitle ? `<div class="data-card-subtitle">${subtitle}</div>` : ''}</div>
        ${badges ? `<div class="data-card-badges">${badges}</div>` : ''}
      </div>
      ${rows ? `<div class="data-card-body">${rows}</div>` : ''}
      ${actions ? `<div class="data-card-actions table-actions">${actions}</div>` : ''}
    </div>`;
  }

  function dualList(tableHtml, cardsHtml, emptyMsg = 'No items found') {
    const cards = cardsHtml || `<div class="empty-state"><h4>${emptyMsg}</h4></div>`;
    return `<div class="table-wrapper">${tableHtml}</div><div class="data-cards">${cards}</div>`;
  }

  function orderActions(o) {
    if (o.fulfillmentStatus === 'Pending Approval') return `<button class="btn btn-sm btn-success" data-action="approve-order" data-id="${o.id}">Approve</button>`;
    if (o.fulfillmentStatus === 'Confirmed') return `<button class="btn btn-sm btn-secondary" data-action="confirm-preparing" data-id="${o.id}">Start Prep</button>`;
    return '';
  }

  function quoteActions(q) {
    return `${q.status === 'Draft' ? `<button class="btn btn-sm btn-primary" data-action="send-quotation" data-id="${q.id}">Send</button> ` : ''}${['Sent', 'Pending', 'Accepted'].includes(q.status) ? `<button class="btn btn-sm btn-success" data-action="convert-quotation" data-id="${q.id}">Convert to SO</button> ` : ''}${['Sent', 'Pending'].includes(q.status) ? `<button class="btn btn-sm btn-secondary" data-action="accept-quotation" data-id="${q.id}">Accept</button> <button class="btn btn-sm btn-danger" data-action="reject-quotation" data-id="${q.id}">Reject</button>` : ''}`;
  }

  function deliveryActions(d) {
    return `${d.status === 'Scheduled' ? `<button class="btn btn-sm btn-secondary" data-action="update-delivery" data-id="${d.id}" data-status="Loading">Start Loading</button> ` : ''}${d.status === 'Loading' ? `<button class="btn btn-sm btn-primary" data-action="update-delivery" data-id="${d.id}" data-status="In Transit">Dispatch</button> ` : ''}${d.status === 'In Transit' ? `<button class="btn btn-sm btn-success" data-action="update-delivery" data-id="${d.id}" data-status="Delivered">Mark Delivered</button> ` : ''}<button class="btn btn-sm btn-secondary" data-action="view-proof" data-id="${d.id}">Proof</button>`;
  }

  function productActions(p) {
    return `<button class="btn btn-sm btn-primary" data-action="view-product" data-id="${p.id}">View</button>
      <button class="btn btn-sm btn-secondary" data-action="edit-product" data-id="${p.id}">Edit</button>
      <button class="btn btn-sm btn-danger" data-action="delete-product" data-id="${p.id}">Delete</button>
      <button class="btn btn-sm btn-secondary" data-action="view-barcode" data-id="${p.id}">Barcode</button>`;
  }

  function customerActions(c) {
    return `<button class="btn btn-sm btn-primary" data-action="view-customer" data-id="${c.id}">View</button>
      <button class="btn btn-sm btn-secondary" data-action="edit-customer" data-id="${c.id}">Edit</button>
      <button class="btn btn-sm btn-danger" data-action="delete-customer" data-id="${c.id}">Delete</button>`;
  }

  function employeeActions(e) {
    return `<button class="btn btn-sm btn-primary" data-action="view-employee" data-id="${e.id}">View</button>
      <button class="btn btn-sm btn-secondary" data-action="edit-employee" data-id="${e.id}">Edit</button>
      <button class="btn btn-sm btn-danger" data-action="delete-employee" data-id="${e.id}">Delete</button>`;
  }

  // ===== Navigation =====
  function renderSidebar() {
    const nav = $('#sidebar-nav');
    nav.innerHTML = NAV_ITEMS.map(item => `
      <a class="nav-item ${state.currentPage === item.id ? 'active' : ''}" data-page="${item.id}">
        ${svgIcon(item.icon)}
        <span>${item.label}</span>
      </a>`).join('');
    nav.querySelectorAll('.nav-item').forEach(el => {
      el.onclick = (e) => { e.preventDefault(); navigateTo(el.dataset.page); };
    });
  }

  function navigateTo(page) {
    state.currentPage = page;
    state.selectedCustomer = null;
    state.searchQuery = '';
    state.chatMobileFocus = false;
    const gs = $('#global-search');
    if (gs) gs.value = '';
    $('#page-title').textContent = PAGE_TITLES[page] || page;
    renderSidebar();
    renderPage();
    closeSidebar();
  }

  function closeSidebar() {
    $('#sidebar').classList.remove('open');
    $('#sidebar-overlay').classList.remove('open');
    document.body.classList.remove('sidebar-open');
  }

  function openSidebar() {
    $('#sidebar').classList.add('open');
    $('#sidebar-overlay').classList.add('open');
    document.body.classList.add('sidebar-open');
  }

  // ===== Page Renderers =====
  const pages = {};

  pages.dashboard = function () {
    const s = state.dashboardStats;
    return `
      <div class="stats-grid">
        ${statCard('Today\'s Orders', s.todaysOrders, 'blue', '↑ 3 from yesterday')}
        ${statCard('Pending Deliveries', s.pendingDeliveries, 'orange', '4 scheduled today')}
        ${statCard('Outstanding Receivables', formatCurrency(s.outstandingReceivables), 'red', '3 overdue accounts')}
        ${statCard('Available Stocks', s.availableStocks.toLocaleString(), 'green', 'Across 3 warehouses')}
        ${statCard('Low Inventory Alerts', s.lowInventoryAlerts, 'orange', 'Action required')}
        ${statCard('Monthly Revenue', formatCurrency(s.monthlyRevenue), 'teal', '↑ 8.9% vs last month')}
        ${statCard('Total Customers', s.totalCustomers, 'purple', '8 active accounts')}
        ${statCard('Pending Invoices', s.pendingInvoices, 'red', formatCurrency(s.outstandingReceivables) + ' total')}
      </div>
      <div class="grid-2">
        <div class="card">
          <div class="card-header"><h3>Top Customers</h3></div>
          <div class="card-body">${dualList(
            `<table><thead><tr><th>Customer</th><th>Orders</th><th>Revenue</th></tr></thead><tbody>${state.topCustomers.map(c => `<tr><td><strong>${c.name}</strong></td><td>${c.orders}</td><td>${formatCurrency(c.revenue)}</td></tr>`).join('')}</tbody></table>`,
            state.topCustomers.map(c => dataCard({ title: c.name, rows: mcRow('Orders', c.orders) + mcRow('Revenue', formatCurrency(c.revenue)) })).join('')
          )}</div>
        </div>
        <div class="card">
          <div class="card-header"><h3>Recent Orders</h3><a class="btn btn-sm btn-secondary" data-nav="orders">View All</a></div>
          <div class="card-body">${dualList(
            `<table><thead><tr><th>Order</th><th>Customer</th><th>Amount</th><th>Status</th></tr></thead><tbody>${state.recentOrders.map(o => `<tr><td>${o.id}</td><td>${o.customer}</td><td>${formatCurrency(o.amount)}</td><td><span class="${badgeClass(o.status)}">${o.status}</span></td></tr>`).join('')}</tbody></table>`,
            state.recentOrders.map(o => dataCard({ title: o.id, subtitle: o.customer, badges: `<span class="${badgeClass(o.status)}">${o.status}</span>`, rows: mcRow('Amount', formatCurrency(o.amount)) })).join('')
          )}</div>
        </div>
        <div class="card">
          <div class="card-header"><h3>Delivery Schedule</h3><a class="btn btn-sm btn-secondary" data-nav="deliveries">View All</a></div>
          <div class="card-body">${dualList(
            `<table><thead><tr><th>Delivery</th><th>Customer</th><th>Driver</th><th>Time</th><th>Status</th></tr></thead><tbody>${state.deliverySchedule.map(d => `<tr><td>${d.id}</td><td>${d.customer}</td><td>${d.driver}</td><td>${d.time}</td><td><span class="${badgeClass(d.status)}">${d.status}</span></td></tr>`).join('')}</tbody></table>`,
            state.deliverySchedule.map(d => dataCard({ title: d.id, subtitle: d.customer, badges: `<span class="${badgeClass(d.status)}">${d.status}</span>`, rows: mcRow('Driver', d.driver) + mcRow('Time', d.time) })).join('')
          )}</div>
        </div>
        <div class="card">
          <div class="card-header"><h3>Low Stock Products</h3><a class="btn btn-sm btn-secondary" data-nav="inventory">View All</a></div>
          <div class="card-body">${dualList(
            `<table><thead><tr><th>Product</th><th>SKU</th><th>Stock</th><th>Reorder</th></tr></thead><tbody>${state.lowStockProducts.map(p => `<tr><td>${p.name}</td><td>${p.sku}</td><td><span class="${badgeClass(p.stock === 0 ? 'Out of Stock' : 'Low Stock')}">${p.stock}</span></td><td>${p.reorderLevel}</td></tr>`).join('')}</tbody></table>`,
            state.lowStockProducts.map(p => dataCard({ title: p.name, subtitle: p.sku, badges: `<span class="${badgeClass(p.stock === 0 ? 'Out of Stock' : 'Low Stock')}">${p.stock} in stock</span>`, rows: mcRow('Reorder Level', p.reorderLevel) })).join('')
          )}</div>
        </div>
      </div>
      <div class="card" style="margin-top:20px">
        <div class="card-header"><h3>Payment Alerts</h3><a class="btn btn-sm btn-secondary" data-nav="invoices">View Invoices</a></div>
        <div class="card-body">${dualList(
          `<table><thead><tr><th>Invoice</th><th>Customer</th><th>Amount</th><th>Due Date</th><th>Overdue</th><th>Action</th></tr></thead>
          <tbody>${state.paymentAlerts.map(a => `<tr><td>${a.id}</td><td>${a.customer}</td><td>${formatCurrency(a.amount)}</td><td>${a.dueDate}</td><td><span class="badge badge-danger">${a.daysOverdue} days</span></td><td><button class="btn btn-sm btn-success" data-action="mark-invoice-paid" data-id="${a.id}">Mark Paid</button></td></tr>`).join('')}</tbody></table>`,
          state.paymentAlerts.map(a => dataCard({
            title: a.id, subtitle: a.customer,
            badges: `<span class="badge badge-danger">${a.daysOverdue} days overdue</span>`,
            rows: mcRow('Amount', formatCurrency(a.amount)) + mcRow('Due Date', a.dueDate),
            actions: `<button class="btn btn-sm btn-success" data-action="mark-invoice-paid" data-id="${a.id}">Mark Paid</button>`
          })).join('')
        )}</div>
      </div>`;
  };

  function statCard(label, value, color, change) {
    return `<div class="stat-card"><div class="stat-card-header"><span class="stat-card-label">${label}</span><div class="stat-card-icon ${color}">${svgIcon('M13 7h8m0 0v8m0-8l-8 8-4-4-6 6')}</div></div><div class="stat-card-value">${value}</div><div class="stat-card-change positive">${change}</div></div>`;
  }

  pages.inventory = function () {
    let products = state.products;
    if (state.inventoryFilter !== 'all') {
      products = products.filter(p => p.status === state.inventoryFilter);
    }
    if (state.searchQuery) {
      const q = state.searchQuery.toLowerCase();
      products = products.filter(p => p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
    }
    return `
      <div class="page-actions">
        <button class="btn btn-primary" data-action="add-product">+ Add Product</button>
        <button class="btn btn-success" data-action="stock-in">Stock In</button>
        <button class="btn btn-warning" data-action="stock-out">Stock Out</button>
        <button class="btn btn-info" data-action="transfer-stock">Transfer Stock</button>
      </div>
      <div class="filters-bar">
        <div class="filter-chips">
          ${['all', 'In Stock', 'Low Stock', 'Out of Stock'].map(f => `<button class="chip ${state.inventoryFilter === f ? 'active' : ''}" data-filter="inventory" data-value="${f}">${f === 'all' ? 'All' : f}</button>`).join('')}
        </div>
        <div class="filter-group"><input type="text" placeholder="Search products..." id="inventory-search" value="${state.searchQuery}"></div>
      </div>
      <div class="card">
        <div class="card-body">${products.length ? dualList(
          `<table><thead><tr><th>Product</th><th>SKU / Barcode</th><th>Category</th><th>Warehouse</th><th>Stock</th><th>Reorder</th><th>Unit Price</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>${products.map(p => `<tr>
            <td><strong>${p.name}</strong></td>
            <td>${p.sku}<br><small style="color:var(--text-muted)">${p.barcode}</small></td>
            <td>${p.category}</td><td>${p.warehouse}</td><td>${p.stock}</td><td>${p.reorderLevel}</td>
            <td>${formatCurrency(p.unitPrice)}</td>
            <td><span class="${badgeClass(p.status)}">${p.status}</span></td>
            <td class="table-actions">${productActions(p)}</td>
          </tr>`).join('')}</tbody></table>`,
          products.map(p => dataCard({
            title: p.name, subtitle: p.sku,
            badges: `<span class="${badgeClass(p.status)}">${p.status}</span>`,
            rows: mcRow('Barcode', p.barcode) + mcRow('Category', p.category) + mcRow('Warehouse', p.warehouse) +
              mcRow('Stock', p.stock) + mcRow('Reorder', p.reorderLevel) + mcRow('Unit Price', formatCurrency(p.unitPrice)),
            actions: productActions(p)
          })).join(''),
          'No products found'
        ) : `<div class="empty-state"><h4>No products found</h4><p>Try adjusting your filters or search query.</p></div>`}</div>
      </div>`;
  };

  pages.customers = function () {
    if (state.selectedCustomer) return renderCustomerDetail(state.selectedCustomer);
    let customers = state.customers;
    if (state.searchQuery) {
      const q = state.searchQuery.toLowerCase();
      customers = customers.filter(c => c.name.toLowerCase().includes(q) || c.company.toLowerCase().includes(q) || c.email.toLowerCase().includes(q));
    }
    return `
      <div class="filters-bar">
        <div class="filter-group"><input type="text" placeholder="Search customers..." id="customer-search" value="${state.searchQuery}"></div>
      </div>
      <div class="card">
        <div class="card-body">${dualList(
          `<table><thead><tr><th>Customer</th><th>Company</th><th>Contact</th><th>Phone / Email</th><th>Orders</th><th>Balance</th><th>Last Order</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>${customers.map(c => `<tr>
            <td><strong>${c.name}</strong></td><td>${c.company}</td><td>${c.contactPerson}</td>
            <td>${c.phone}<br><small>${c.email}</small></td><td>${c.totalOrders}</td>
            <td>${formatCurrency(c.outstandingBalance)}</td><td>${c.lastOrderDate}</td>
            <td><span class="${badgeClass(c.status)}">${c.status}</span></td>
            <td class="table-actions">${customerActions(c)}</td>
          </tr>`).join('')}</tbody></table>`,
          customers.map(c => dataCard({
            title: c.name, subtitle: c.company,
            badges: `<span class="${badgeClass(c.status)}">${c.status}</span>`,
            rows: mcRow('Contact', c.contactPerson) + mcRow('Phone', c.phone) + mcRow('Email', c.email) +
              mcRow('Orders', c.totalOrders) + mcRow('Balance', formatCurrency(c.outstandingBalance)) + mcRow('Last Order', c.lastOrderDate),
            actions: customerActions(c)
          })).join('')
        )}</div>
      </div>`;
  };

  function renderCustomerDetail(id) {
    const c = state.customers.find(x => x.id === id);
    if (!c) return '<div class="empty-state"><h4>Customer not found</h4></div>';
    return `
      <a class="back-link" data-action="back-customers">← Back to Customers</a>
      <div class="detail-header">
        <div><h2 style="font-size:1.5rem;margin-bottom:4px">${c.name}</h2><p style="color:var(--text-muted)">${c.company}</p></div>
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
          <span class="${badgeClass(c.status)}">${c.status}</span>
          <button class="btn btn-sm btn-secondary" data-action="edit-customer" data-id="${c.id}">Edit</button>
          <button class="btn btn-sm btn-danger" data-action="delete-customer" data-id="${c.id}">Delete</button>
        </div>
      </div>
      <div class="detail-grid">
        <div class="detail-item"><label>Contact Person</label><span>${c.contactPerson}</span></div>
        <div class="detail-item"><label>Phone</label><span>${c.phone}</span></div>
        <div class="detail-item"><label>Email</label><span>${c.email}</span></div>
        <div class="detail-item"><label>Address</label><span>${c.address}</span></div>
        <div class="detail-item"><label>Payment Terms</label><span>${c.paymentTerms}</span></div>
        <div class="detail-item"><label>Outstanding Balance</label><span>${formatCurrency(c.outstandingBalance)}</span></div>
      </div>
      <div class="grid-2">
        <div class="card"><div class="card-header"><h3>Recent Orders</h3></div><div class="card-body">${dualList(
          `<table><thead><tr><th>Order</th><th>Date</th><th>Amount</th><th>Status</th></tr></thead>
          <tbody>${(c.recentOrders.length ? c.recentOrders : [{ id: '—', date: '—', amount: 0, status: 'N/A' }]).map(o => `<tr><td>${o.id}</td><td>${o.date}</td><td>${o.amount ? formatCurrency(o.amount) : '—'}</td><td>${o.status !== 'N/A' ? `<span class="${badgeClass(o.status)}">${o.status}</span>` : '—'}</td></tr>`).join('')}</tbody></table>`,
          (c.recentOrders.length ? c.recentOrders : [{ id: '—', date: '—', amount: 0, status: 'N/A' }]).map(o => dataCard({
            title: o.id,
            badges: o.status !== 'N/A' ? `<span class="${badgeClass(o.status)}">${o.status}</span>` : '',
            rows: mcRow('Date', o.date) + mcRow('Amount', o.amount ? formatCurrency(o.amount) : '—')
          })).join('')
        )}</div></div>
        <div class="card"><div class="card-header"><h3>Payment History</h3></div><div class="card-body">${dualList(
          `<table><thead><tr><th>Payment</th><th>Date</th><th>Amount</th><th>Method</th></tr></thead>
          <tbody>${(c.paymentHistory.length ? c.paymentHistory : [{ id: '—', date: '—', amount: 0, method: '—' }]).map(p => `<tr><td>${p.id}</td><td>${p.date}</td><td>${p.amount ? formatCurrency(p.amount) : '—'}</td><td>${p.method}</td></tr>`).join('')}</tbody></table>`,
          (c.paymentHistory.length ? c.paymentHistory : [{ id: '—', date: '—', amount: 0, method: '—' }]).map(p => dataCard({
            title: p.id,
            rows: mcRow('Date', p.date) + mcRow('Amount', p.amount ? formatCurrency(p.amount) : '—') + mcRow('Method', p.method)
          })).join('')
        )}</div></div>
      </div>
      <div class="grid-2" style="margin-top:20px">
        <div class="card"><div class="card-header"><h3>Contact Persons</h3></div><div class="card-body">
          ${c.contactPersons.map(p => `<div style="padding:12px 0;border-bottom:1px solid var(--border)"><strong>${p.name}</strong> — ${p.role}<br><small>${p.phone} · ${p.email}</small></div>`).join('')}
        </div></div>
        <div class="card"><div class="card-header"><h3>Notes</h3></div><div class="card-body"><p>${c.notes || 'No notes added.'}</p></div></div>
      </div>`;
  }

  pages.orders = function () {
    const tabs = [
      { id: 'quotations', label: 'Quotations' },
      { id: 'purchaseOrders', label: 'Purchase Orders' },
      { id: 'salesOrders', label: 'Sales Orders' },
      { id: 'tracking', label: 'Order Tracking' }
    ];
    let orders = state.orders[state.ordersTab] || [];
    if (state.ordersFilter !== 'all' && state.ordersTab !== 'tracking') {
      orders = orders.filter(o => (o.fulfillmentStatus || o.status) === state.ordersFilter);
    }
    if (state.searchQuery && state.ordersTab !== 'tracking') {
      const q = state.searchQuery.toLowerCase();
      orders = orders.filter(o => o.id.toLowerCase().includes(q) || o.customer.toLowerCase().includes(q));
    }
    const statusFilters = ['all', 'Draft', 'Pending Approval', 'Confirmed', 'Preparing', 'Out for Delivery', 'Delivered', 'Cancelled'];
    let tableHtml = '';
    let cardsHtml = '';
    if (state.ordersTab === 'tracking') {
      tableHtml = `<table><thead><tr><th>Order</th><th>Customer</th><th>Status</th><th>Location</th><th>ETA</th><th>Driver</th></tr></thead>
        <tbody>${orders.map(o => `<tr><td>${o.id}</td><td>${o.customer}</td><td><span class="${badgeClass(o.currentStatus)}">${o.currentStatus}</span></td><td>${o.location}</td><td>${o.eta}</td><td>${o.driver}</td></tr>`).join('')}</tbody></table>`;
      cardsHtml = orders.map(o => dataCard({
        title: o.id, subtitle: o.customer,
        badges: `<span class="${badgeClass(o.currentStatus)}">${o.currentStatus}</span>`,
        rows: mcRow('Location', o.location) + mcRow('ETA', o.eta) + mcRow('Driver', o.driver)
      })).join('');
    } else {
      tableHtml = `<table><thead><tr><th>Order #</th><th>Customer</th><th>Products</th><th>Date</th><th>Total</th><th>Payment</th><th>Fulfillment</th><th>Delivery</th><th>Actions</th></tr></thead>
        <tbody>${orders.map(o => `<tr>
          <td>${o.id}</td><td>${o.customer}</td><td style="max-width:180px">${o.products}</td><td>${o.orderDate}</td>
          <td>${formatCurrency(o.totalAmount)}</td>
          <td><span class="${badgeClass(o.paymentStatus)}">${o.paymentStatus}</span></td>
          <td><span class="${badgeClass(o.fulfillmentStatus)}">${o.fulfillmentStatus}</span></td>
          <td>${o.deliveryStatus !== 'N/A' ? `<span class="${badgeClass(o.deliveryStatus)}">${o.deliveryStatus}</span>` : '—'}</td>
          <td class="table-actions">${orderActions(o) || '—'}</td>
        </tr>`).join('')}</tbody></table>`;
      cardsHtml = orders.map(o => dataCard({
        title: o.id, subtitle: o.customer,
        badges: `<span class="${badgeClass(o.fulfillmentStatus)}">${o.fulfillmentStatus}</span>`,
        rows: mcRow('Products', o.products) + mcRow('Date', o.orderDate) + mcRow('Total', formatCurrency(o.totalAmount)) +
          mcRow('Payment', `<span class="${badgeClass(o.paymentStatus)}">${o.paymentStatus}</span>`) +
          mcRow('Delivery', o.deliveryStatus !== 'N/A' ? `<span class="${badgeClass(o.deliveryStatus)}">${o.deliveryStatus}</span>` : '—'),
        actions: orderActions(o)
      })).join('');
    }
    return `
      <div class="tabs">${tabs.map(t => `<button class="tab ${state.ordersTab === t.id ? 'active' : ''}" data-orders-tab="${t.id}">${t.label}</button>`).join('')}</div>
      ${state.ordersTab !== 'tracking' ? `<div class="filters-bar">
        <div class="filter-chips">${statusFilters.map(f => `<button class="chip ${state.ordersFilter === f ? 'active' : ''}" data-filter="orders" data-value="${f}">${f === 'all' ? 'All Statuses' : f}</button>`).join('')}</div>
        <div class="filter-group"><input type="text" placeholder="Search orders..." id="orders-search" value="${state.searchQuery}"></div>
      </div>` : ''}
      <div class="card"><div class="card-body">${dualList(tableHtml, cardsHtml, 'No orders found')}</div></div>`;
  };

  pages.quotations = function () {
    let quotes = state.quotations;
    if (state.searchQuery) {
      const q = state.searchQuery.toLowerCase();
      quotes = quotes.filter(qt => qt.id.toLowerCase().includes(q) || qt.customer.toLowerCase().includes(q));
    }
    return `
      <div class="page-actions"><button class="btn btn-primary" data-action="create-quotation">+ Create Quotation</button></div>
      <div class="card"><div class="card-body">${dualList(
        `<table><thead><tr><th>Quotation #</th><th>Customer</th><th>Items</th><th>Valid Until</th><th>Amount</th><th>Status</th><th>Actions</th></tr></thead>
        <tbody>${quotes.map(q => `<tr>
          <td>${q.id}</td><td>${q.customer}</td><td style="max-width:200px">${q.items}</td><td>${q.validUntil}</td>
          <td>${formatCurrency(q.amount)}</td><td><span class="${badgeClass(q.status)}">${q.status}</span></td>
          <td class="table-actions">${quoteActions(q) || '—'}</td>
        </tr>`).join('')}</tbody></table>`,
        quotes.map(q => dataCard({
          title: q.id, subtitle: q.customer,
          badges: `<span class="${badgeClass(q.status)}">${q.status}</span>`,
          rows: mcRow('Items', q.items) + mcRow('Valid Until', q.validUntil) + mcRow('Amount', formatCurrency(q.amount)),
          actions: quoteActions(q)
        })).join('')
      )}</div></div>`;
  };

  pages.invoices = function () {
    const fs = state.financeSummary;
    let invoices = state.invoices;
    if (state.searchQuery) {
      const q = state.searchQuery.toLowerCase();
      invoices = invoices.filter(i => i.id.toLowerCase().includes(q) || i.customer.toLowerCase().includes(q));
    }
    return `
      <div class="stats-grid">
        ${statCard('Total Receivables', formatCurrency(fs.totalReceivables), 'blue', 'Outstanding balance')}
        ${statCard('Paid This Month', formatCurrency(fs.totalPaidThisMonth), 'green', 'June 2024')}
        ${statCard('Overdue Amount', formatCurrency(fs.overdueAmount), 'red', 'Requires follow-up')}
        ${statCard('Expenses', formatCurrency(fs.expenses), 'orange', 'Operating costs')}
        ${statCard('Est. Profit', formatCurrency(fs.estimatedProfit), 'teal', '67.1% margin')}
      </div>
      <div class="card">
        <div class="card-body">${dualList(
          `<table><thead><tr><th>Invoice #</th><th>Customer</th><th>Order</th><th>Due Date</th><th>Amount</th><th>Paid</th><th>Balance</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>${invoices.map(i => `<tr>
            <td>${i.id}</td><td>${i.customer}</td><td>${i.relatedOrder}</td><td>${i.dueDate}</td>
            <td>${formatCurrency(i.amount)}</td><td>${formatCurrency(i.paidAmount)}</td><td>${formatCurrency(i.balance)}</td>
            <td><span class="${badgeClass(i.status)}">${i.status}</span></td>
            <td>${i.status !== 'Paid' ? `<button class="btn btn-sm btn-success" data-action="mark-invoice-paid" data-id="${i.id}">Mark Paid</button>` : '—'}</td>
          </tr>`).join('')}</tbody></table>`,
          invoices.map(i => dataCard({
            title: i.id, subtitle: i.customer,
            badges: `<span class="${badgeClass(i.status)}">${i.status}</span>`,
            rows: mcRow('Order', i.relatedOrder) + mcRow('Due Date', i.dueDate) + mcRow('Amount', formatCurrency(i.amount)) +
              mcRow('Paid', formatCurrency(i.paidAmount)) + mcRow('Balance', formatCurrency(i.balance)),
            actions: i.status !== 'Paid' ? `<button class="btn btn-sm btn-success" data-action="mark-invoice-paid" data-id="${i.id}">Mark Paid</button>` : ''
          })).join('')
        )}</div>
      </div>`;
  };

  pages.payments = function () {
    let payments = state.payments;
    if (state.searchQuery) {
      const q = state.searchQuery.toLowerCase();
      payments = payments.filter(p => p.id.toLowerCase().includes(q) || p.customer.toLowerCase().includes(q));
    }
    return `
      <div class="card"><div class="card-body">${dualList(
        `<table><thead><tr><th>Reference #</th><th>Customer</th><th>Invoice</th><th>Method</th><th>Amount</th><th>Date</th><th>Status</th></tr></thead>
        <tbody>${payments.map(p => `<tr>
          <td>${p.id}</td><td>${p.customer}</td><td>${p.invoice}</td><td>${p.method}</td>
          <td>${formatCurrency(p.amount)}</td><td>${p.date}</td><td><span class="${badgeClass(p.status)}">${p.status}</span></td>
        </tr>`).join('')}</tbody></table>`,
        payments.map(p => dataCard({
          title: p.id, subtitle: p.customer,
          badges: `<span class="${badgeClass(p.status)}">${p.status}</span>`,
          rows: mcRow('Invoice', p.invoice) + mcRow('Method', p.method) + mcRow('Amount', formatCurrency(p.amount)) + mcRow('Date', p.date)
        })).join('')
      )}</div></div>`;
  };

  pages.deliveries = function () {
    return `
      <div class="card"><div class="card-body">${dualList(
        `<table><thead><tr><th>Delivery #</th><th>Customer</th><th>Driver</th><th>Vehicle</th><th>Date</th><th>Route</th><th>Status</th><th>Proof</th><th>Actions</th></tr></thead>
        <tbody>${state.deliveries.map(d => `<tr>
          <td>${d.id}</td><td>${d.customer}</td><td>${d.driver}</td><td>${d.vehicle}</td><td>${d.date}</td><td>${d.route}</td>
          <td><span class="${badgeClass(d.status)}">${d.status}</span></td>
          <td>${d.proof.signature ? '✓ Sig' : '—'} ${d.proof.photo ? '✓ Photo' : ''}</td>
          <td class="table-actions">${deliveryActions(d)}</td>
        </tr>`).join('')}</tbody></table>`,
        state.deliveries.map(d => dataCard({
          title: d.id, subtitle: d.customer,
          badges: `<span class="${badgeClass(d.status)}">${d.status}</span>`,
          rows: mcRow('Driver', d.driver) + mcRow('Vehicle', d.vehicle) + mcRow('Date', d.date) + mcRow('Route', d.route) +
            mcRow('Proof', `${d.proof.signature ? '✓ Signature' : 'No signature'}${d.proof.photo ? ' · ✓ Photo' : ''}`),
          actions: deliveryActions(d)
        })).join('')
      )}</div></div>`;
  };

  pages.employees = function () {
    let employees = state.employees;
    if (state.searchQuery) {
      const q = state.searchQuery.toLowerCase();
      employees = employees.filter(e =>
        e.name.toLowerCase().includes(q) || e.role.toLowerCase().includes(q) ||
        e.department.toLowerCase().includes(q) || e.phone.includes(q)
      );
    }
    return `
      <div class="page-toolbar">
        <button class="btn btn-primary" data-action="add-employee">+ Add Employee</button>
        <div class="filter-group page-toolbar-search">
          <input type="text" placeholder="Search employees..." id="employee-search" value="${state.searchQuery}">
        </div>
      </div>
      <div class="card"><div class="card-body">${employees.length ? dualList(
        `<table><thead><tr><th>Employee</th><th>Role</th><th>Department</th><th>Warehouse / Route</th><th>Contact</th><th>Status</th><th>Actions</th></tr></thead>
        <tbody>${employees.map(e => `<tr>
          <td><strong>${e.name}</strong><br><small style="color:var(--text-muted)">${e.id}</small></td>
          <td>${e.role}</td><td>${e.department}</td><td>${e.warehouse}</td>
          <td>${formatPhonePH(e.phone)}</td>
          <td><span class="${badgeClass(e.status)}">${e.status}</span></td>
          <td class="table-actions">${employeeActions(e)}</td>
        </tr>`).join('')}</tbody></table>`,
        employees.map(e => dataCard({
          title: e.name, subtitle: e.id,
          badges: `<span class="${badgeClass(e.status)}">${e.status}</span>`,
          rows: mcRow('Role', e.role) + mcRow('Department', e.department) + mcRow('Warehouse / Route', e.warehouse) + mcRow('Phone', formatPhonePH(e.phone)),
          actions: employeeActions(e)
        })).join(''),
        'No employees found'
      ) : `<div class="empty-state"><h4>No employees found</h4></div>`}</div></div>`;
  };

  pages.communication = function () {
    const channels = state.messages.channels;
    const msgs = state.messages.chatMessages[state.activeChatChannel] || [];
    const active = channels.find(c => c.id === state.activeChatChannel);
    return `
      <div class="tabs">
        <button class="tab ${state.commTab === 'chat' ? 'active' : ''}" data-comm-tab="chat">Chat</button>
        <button class="tab ${state.commTab === 'announcements' ? 'active' : ''}" data-comm-tab="announcements">Announcements</button>
      </div>
      ${state.commTab === 'chat' ? `
        <div class="chat-layout ${state.chatMobileFocus ? 'chat-mobile-focus' : ''}">
          <div class="chat-sidebar">
            ${channels.map(c => `
              <div class="chat-channel ${c.id === state.activeChatChannel ? 'active' : ''}" data-channel="${c.id}">
                <div class="chat-channel-avatar">${c.name.substring(0, 2).toUpperCase()}</div>
                <div class="chat-channel-info">
                  <div class="chat-channel-name">${c.name} ${c.type === 'customer' ? '<small>(Customer)</small>' : ''}</div>
                  <div class="chat-channel-preview">${c.lastMessage}</div>
                </div>
                ${c.unread ? `<span class="chat-unread">${c.unread}</span>` : ''}
              </div>`).join('')}
          </div>
          <div class="chat-main">
            <div class="chat-header">
              <button type="button" class="chat-back-btn" data-action="chat-back" aria-label="Back to channels">←</button>
              <span>${active ? active.name : 'Select a channel'}</span>
            </div>
            <div class="chat-messages" id="chat-messages">
              ${msgs.map(m => `
                <div class="chat-message ${m.self ? 'outgoing' : 'incoming'}">
                  ${!m.self ? `<strong>${m.sender}</strong><br>` : ''}${m.text}
                  <div class="chat-message-meta">${m.time}</div>
                </div>`).join('')}
            </div>
            <div class="chat-input-area">
              <input type="text" id="chat-input" placeholder="Type a message...">
              <button class="btn btn-primary" data-action="send-message">Send</button>
            </div>
          </div>
        </div>` : renderAnnouncements()}`;
  };

  function renderAnnouncements() {
    return `
      <div class="grid-2">
        <div class="card">
          <div class="card-header"><h3>Send Announcement</h3></div>
          <div class="card-body">
            <div class="form-group"><label>Title</label><input type="text" id="ann-title" placeholder="Announcement title"></div>
            <div class="form-group"><label>Message</label><textarea id="ann-message" placeholder="Write your announcement..."></textarea></div>
            <div class="form-group"><label>Target Group</label>
              <select id="ann-target">
                <option>All Staff</option><option>Management Team</option><option>Sales Team</option>
                <option>Warehouse Team</option><option>Delivery Team</option><option>Customer Support</option>
              </select>
            </div>
            <button class="btn btn-primary" data-action="send-announcement">Send Announcement</button>
          </div>
        </div>
        <div class="card">
          <div class="card-header"><h3>Recent Announcements</h3></div>
          <div class="card-body">
            ${state.announcements.map(a => `
              <div style="padding:16px 0;border-bottom:1px solid var(--border)">
                <strong>${a.title}</strong>
                <span class="badge badge-info" style="margin-left:8px">${a.targetGroup}</span>
                <p style="margin:8px 0;color:var(--text-muted);font-size:.875rem">${a.message}</p>
                <small style="color:var(--text-muted)">${a.date}</small>
              </div>`).join('')}
          </div>
        </div>
      </div>`;
  }

  pages.reports = function () {
    const r = state.reports;
    const maxRev = Math.max(...r.monthlyRevenue.map(m => m.value));
    return `
      <div class="grid-3" style="margin-bottom:24px">
        ${['Sales Report', 'Inventory Report', 'Financial Report', 'Customer Report', 'Delivery Report'].map((name, i) => {
          const colors = ['blue', 'green', 'teal', 'purple', 'orange'];
          return `<div class="card report-card"><div class="card-body">
            <div class="report-card-icon ${colors[i % 5]}" style="background:var(--bg)">${svgIcon('M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z')}</div>
            <h4>${name}</h4><p style="font-size:.85rem;color:var(--text-muted)">View detailed ${name.toLowerCase()}</p>
          </div></div>`;
        }).join('')}
      </div>
      <div class="grid-2">
        <div class="card"><div class="card-header"><h3>Monthly Revenue Trend</h3></div><div class="card-body chart-container">
          <div class="bar-chart">${r.monthlyRevenue.map(m => `
            <div class="bar-chart-item">
              <div class="bar-chart-value">${(m.value / 1000).toFixed(0)}k</div>
              <div class="bar-chart-bar" style="height:${(m.value / maxRev * 160)}px"></div>
              <div class="bar-chart-label">${m.month}</div>
            </div>`).join('')}
          </div>
        </div></div>
        <div class="card"><div class="card-header"><h3>Top Selling Products</h3></div><div class="card-body">
          ${r.topSellingProducts.map((p, i) => {
            const max = r.topSellingProducts[0].revenue;
            return `<div class="horizontal-bar"><div class="horizontal-bar-label">${p.name}</div>
              <div class="horizontal-bar-track"><div class="horizontal-bar-fill" style="width:${p.revenue / max * 100}%"></div></div>
              <div class="horizontal-bar-value">${formatCurrency(p.revenue)}</div></div>`;
          }).join('')}
        </div></div>
        <div class="card"><div class="card-header"><h3>Best Customers</h3></div><div class="card-body">${dualList(
          `<table><thead><tr><th>Customer</th><th>Revenue</th><th>Orders</th></tr></thead>
          <tbody>${r.bestCustomers.map(c => `<tr><td>${c.name}</td><td>${formatCurrency(c.revenue)}</td><td>${c.orders}</td></tr>`).join('')}</tbody></table>`,
          r.bestCustomers.map(c => dataCard({ title: c.name, rows: mcRow('Revenue', formatCurrency(c.revenue)) + mcRow('Orders', c.orders) })).join('')
        )}</div></div>
        <div class="card"><div class="card-header"><h3>Slow Moving Stocks</h3></div><div class="card-body">${dualList(
          `<table><thead><tr><th>Product</th><th>Stock</th><th>Last Sold</th></tr></thead>
          <tbody>${r.slowMovingStocks.map(s => `<tr><td>${s.name}</td><td>${s.stock}</td><td>${s.lastSold}</td></tr>`).join('')}</tbody></table>`,
          r.slowMovingStocks.map(s => dataCard({ title: s.name, rows: mcRow('Stock', s.stock) + mcRow('Last Sold', s.lastSold) })).join('')
        )}</div></div>
        <div class="card"><div class="card-header"><h3>Overdue Receivables</h3></div><div class="card-body">${dualList(
          `<table><thead><tr><th>Customer</th><th>Amount</th><th>Days Overdue</th></tr></thead>
          <tbody>${r.overdueReceivables.map(o => `<tr><td>${o.customer}</td><td>${formatCurrency(o.amount)}</td><td><span class="badge badge-danger">${o.days} days</span></td></tr>`).join('')}</tbody></table>`,
          r.overdueReceivables.map(o => dataCard({
            title: o.customer,
            badges: `<span class="badge badge-danger">${o.days} days overdue</span>`,
            rows: mcRow('Amount', formatCurrency(o.amount))
          })).join('')
        )}</div></div>
        <div class="card"><div class="card-header"><h3>Delivery & Profit Summary</h3></div><div class="card-body">
          <div class="detail-grid">
            <div class="detail-item"><label>Delivery Success Rate</label><span style="color:var(--success);font-size:1.5rem">${r.deliverySuccessRate}%</span></div>
            <div class="detail-item"><label>Revenue</label><span>${formatCurrency(r.profitSummary.revenue)}</span></div>
            <div class="detail-item"><label>Expenses</label><span>${formatCurrency(r.profitSummary.expenses)}</span></div>
            <div class="detail-item"><label>Net Profit</label><span style="color:var(--success)">${formatCurrency(r.profitSummary.profit)}</span></div>
            <div class="detail-item"><label>Profit Margin</label><span>${r.profitSummary.margin}%</span></div>
          </div>
        </div></div>
      </div>`;
  };

  pages.settings = function () {
    const s = state.settings;
    return `
      <div class="grid-2">
        <div class="card"><div class="card-body">
          <div class="settings-section"><h4>Company Profile</h4>
            <div class="form-group"><label>Company Name</label><input type="text" value="${s.companyProfile.name}"></div>
            <div class="form-group"><label>Address</label><input type="text" value="${s.companyProfile.address}"></div>
            <div class="form-row">
              <div class="form-group"><label>Phone</label><input type="text" value="${s.companyProfile.phone}"></div>
              <div class="form-group"><label>Email</label><input type="email" value="${s.companyProfile.email}"></div>
            </div>
            <div class="form-row">
              <div class="form-group"><label>Website</label><input type="text" value="${s.companyProfile.website}"></div>
              <div class="form-group"><label>Tax ID</label><input type="text" value="${s.companyProfile.taxId}"></div>
            </div>
            <button class="btn btn-primary" data-action="save-settings">Save Profile</button>
          </div>
        </div></div>
        <div class="card"><div class="card-body">
          <div class="settings-section"><h4>Warehouse Setup</h4>
            ${state.warehouses.map(w => `
              <div style="padding:12px 0;border-bottom:1px solid var(--border)">
                <strong>${w.name}</strong> — ${w.location}<br>
                <small>Capacity: ${w.used.toLocaleString()} / ${w.capacity.toLocaleString()} units (${Math.round(w.used/w.capacity*100)}% used)</small>
                <div style="background:#f1f5f9;border-radius:4px;height:8px;margin-top:8px"><div style="background:var(--primary);height:100%;border-radius:4px;width:${w.used/w.capacity*100}%"></div></div>
              </div>`).join('')}
          </div>
          <div class="settings-section"><h4>Notification Preferences</h4>
            ${Object.entries(s.notificationPreferences).map(([key, val]) => `
              <div class="toggle-row"><span>${key.replace(/([A-Z])/g, ' $1').replace(/^./, s => s.toUpperCase())}</span>
                <div class="toggle ${val ? 'on' : ''}" data-toggle="${key}"></div></div>`).join('')}
          </div>
        </div></div>
        <div class="card"><div class="card-body">
          <div class="settings-section"><h4>Payment Terms</h4>
            <div class="form-group"><label>Default Terms</label><input type="text" value="${s.paymentTerms.defaultTerms}"></div>
            <div class="form-group"><label>Early Payment Discount</label><input type="text" value="${s.paymentTerms.earlyPaymentDiscount}"></div>
            <div class="form-group"><label>Late Payment Penalty</label><input type="text" value="${s.paymentTerms.latePaymentPenalty}"></div>
          </div>
          <div class="settings-section"><h4>Document Numbering</h4>
            ${Object.entries(s.documentNumbering).map(([key, val]) => `
              <div class="form-group"><label>${key.replace(/([A-Z])/g, ' $1').replace(/^./, s => s.toUpperCase())}</label><input type="text" value="${val}"></div>`).join('')}
          </div>
          <div class="settings-section"><h4>User Roles</h4>
            <p style="font-size:.875rem;color:var(--text-muted);margin-bottom:12px">Owner, Manager, Sales Agent, Warehouse Staff, Driver, Accountant</p>
            <div style="display:flex;flex-wrap:wrap;gap:8px">
              ${['Owner', 'Manager', 'Sales Agent', 'Warehouse Staff', 'Driver', 'Accountant'].map(r => `<span class="badge badge-info">${r}</span>`).join('')}
            </div>
          </div>
        </div></div>
      </div>`;
  };

  // ===== Render & Events =====
  function renderPage() {
    const content = $('#page-content');
    const focusId = document.activeElement?.id;
    const selStart = document.activeElement?.selectionStart;
    const selEnd = document.activeElement?.selectionEnd;
    const renderer = pages[state.currentPage];
    content.innerHTML = renderer ? renderer() : '<div class="empty-state"><h4>Page not found</h4></div>';
    bindPageEvents();
    if (focusId && content.querySelector('#' + CSS.escape(focusId))) {
      const el = document.getElementById(focusId);
      el.focus();
      if (typeof selStart === 'number' && el.setSelectionRange) {
        el.setSelectionRange(selStart, selEnd ?? selStart);
      }
    }
    const cm = $('#chat-messages');
    if (cm) cm.scrollTop = cm.scrollHeight;
  }

  function bindPageEvents() {
    // Navigation links in dashboard
    $$('[data-nav]').forEach(el => { el.onclick = () => navigateTo(el.dataset.nav); });

    // Filter chips
    $$('[data-filter]').forEach(el => {
      el.onclick = () => {
        const type = el.dataset.filter;
        const val = el.dataset.value;
        if (type === 'inventory') state.inventoryFilter = val;
        if (type === 'orders') state.ordersFilter = val;
        renderPage();
      };
    });

    // Tabs
    $$('[data-orders-tab]').forEach(el => {
      el.onclick = () => { state.ordersTab = el.dataset.ordersTab; state.ordersFilter = 'all'; renderPage(); };
    });
    $$('[data-comm-tab]').forEach(el => {
      el.onclick = () => {
        state.commTab = el.dataset.commTab;
        if (el.dataset.commTab !== 'chat') state.chatMobileFocus = false;
        renderPage();
      };
    });

    // Chat channels
    $$('[data-channel]').forEach(el => {
      el.onclick = () => {
        state.activeChatChannel = el.dataset.channel;
        if (window.innerWidth <= 768) state.chatMobileFocus = true;
        renderPage();
      };
    });

    // Search inputs
    const searchMap = { 'inventory-search': 'inventory', 'customer-search': 'customers', 'orders-search': 'orders', 'employee-search': 'employees' };
    Object.entries(searchMap).forEach(([id, page]) => {
      const input = $('#' + id);
      if (input) {
        input.oninput = (e) => { state.searchQuery = e.target.value; if (state.currentPage === page) renderPage(); };
      }
    });

    // Action buttons
    $$('[data-action]').forEach(el => {
      el.onclick = () => handleAction(el.dataset.action, el);
    });

    // Settings toggles
    $$('[data-toggle]').forEach(el => {
      el.onclick = () => {
        const key = el.dataset.toggle;
        state.settings.notificationPreferences[key] = !state.settings.notificationPreferences[key];
        el.classList.toggle('on');
        showToast('Notification preference updated');
      };
    });
  }

  function handleAction(action, el) {
    switch (action) {
      case 'chat-back':
        state.chatMobileFocus = false;
        renderPage();
        break;
      case 'view-customer':
        state.selectedCustomer = el.dataset.id;
        renderPage();
        break;
      case 'back-customers':
        state.selectedCustomer = null;
        renderPage();
        break;
      case 'edit-customer': {
        const c = state.customers.find(x => x.id === el.dataset.id);
        if (!c) break;
        showModal('Edit Customer', `
          <div class="form-group"><label>Customer Name</label><input type="text" id="edit-cust-name" value="${c.name}"></div>
          <div class="form-group"><label>Company / Business Name</label><input type="text" id="edit-cust-company" value="${c.company}"></div>
          <div class="form-row">
            <div class="form-group"><label>Contact Person</label><input type="text" id="edit-cust-contact" value="${c.contactPerson}"></div>
            <div class="form-group"><label>Status</label>
              <select id="edit-cust-status">
                <option value="Active" ${c.status === 'Active' ? 'selected' : ''}>Active</option>
                <option value="Inactive" ${c.status === 'Inactive' ? 'selected' : ''}>Inactive</option>
              </select>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group"><label>Phone</label><input type="text" id="edit-cust-phone" value="${c.phone}"></div>
            <div class="form-group"><label>Email</label><input type="email" id="edit-cust-email" value="${c.email}"></div>
          </div>
          <div class="form-group"><label>Address</label><input type="text" id="edit-cust-address" value="${c.address || ''}"></div>
          <div class="form-group"><label>Payment Terms</label>
            <select id="edit-cust-terms">
              <option value="Net 15" ${c.paymentTerms === 'Net 15' ? 'selected' : ''}>Net 15</option>
              <option value="Net 30" ${c.paymentTerms === 'Net 30' ? 'selected' : ''}>Net 30</option>
              <option value="Net 45" ${c.paymentTerms === 'Net 45' ? 'selected' : ''}>Net 45</option>
            </select>
          </div>
          <div class="form-group"><label>Notes</label><textarea id="edit-cust-notes">${c.notes || ''}</textarea></div>`,
          `<button class="btn btn-secondary" data-action="close-modal">Cancel</button>
           <button class="btn btn-primary" id="confirm-edit-customer">Save Changes</button>`);
        $('#confirm-edit-customer').onclick = () => {
          const name = $('#edit-cust-name').value.trim();
          if (!name) { showToast('Customer name required', 'error'); return; }
          c.name = name;
          c.company = $('#edit-cust-company').value.trim() || name;
          c.contactPerson = $('#edit-cust-contact').value.trim() || c.contactPerson;
          c.phone = $('#edit-cust-phone').value.trim() || c.phone;
          c.email = $('#edit-cust-email').value.trim() || c.email;
          c.address = $('#edit-cust-address').value.trim();
          c.paymentTerms = $('#edit-cust-terms').value;
          c.status = $('#edit-cust-status').value;
          c.notes = $('#edit-cust-notes').value.trim();
          if (c.contactPersons && c.contactPersons.length) {
            c.contactPersons[0].name = c.contactPerson;
            c.contactPersons[0].phone = c.phone;
            c.contactPersons[0].email = c.email;
          }
          closeModal();
          showToast('Customer "' + name + '" updated');
          renderPage();
        };
        break;
      }
      case 'delete-customer': {
        const c = state.customers.find(x => x.id === el.dataset.id);
        if (!c) break;
        showModal('Delete Customer', `
          <p>Are you sure you want to delete <strong>${c.name}</strong>?</p>
          <p style="margin-top:12px;color:var(--text-muted);font-size:.875rem">Related orders and invoices will remain in the demo data.</p>`,
          `<button class="btn btn-secondary" data-action="close-modal">Cancel</button>
           <button class="btn btn-danger" id="confirm-delete-customer">Delete</button>`);
        $('#confirm-delete-customer').onclick = () => {
          state.customers = state.customers.filter(x => x.id !== c.id);
          state.dashboardStats.totalCustomers = state.customers.length;
          if (state.selectedCustomer === c.id) state.selectedCustomer = null;
          closeModal();
          showToast('Customer "' + c.name + '" deleted', 'warning');
          renderPage();
        };
        break;
      }
      case 'approve-order': {
        const order = state.orders.salesOrders.find(o => o.id === el.dataset.id);
        if (order) { order.fulfillmentStatus = 'Confirmed'; showToast('Order ' + order.id + ' approved'); renderPage(); }
        break;
      }
      case 'confirm-preparing': {
        const order = state.orders.salesOrders.find(o => o.id === el.dataset.id);
        if (order) { order.fulfillmentStatus = 'Preparing'; showToast('Order ' + order.id + ' is now being prepared'); renderPage(); }
        break;
      }
      case 'mark-invoice-paid': {
        const inv = state.invoices.find(i => i.id === el.dataset.id);
        if (inv && inv.status !== 'Paid') {
          inv.paidAmount = inv.amount;
          inv.balance = 0;
          inv.status = 'Paid';
          state.paymentAlerts = state.paymentAlerts.filter(a => a.id !== inv.id);
          const cust = state.customers.find(c => c.id === inv.customerId);
          if (cust) cust.outstandingBalance = Math.max(0, cust.outstandingBalance - inv.amount);
          showToast('Invoice ' + inv.id + ' marked as paid');
          renderPage();
        }
        break;
      }
      case 'send-quotation': {
        const q = state.quotations.find(x => x.id === el.dataset.id);
        if (q) { q.status = 'Sent'; showToast('Quotation ' + q.id + ' sent to customer'); renderPage(); }
        break;
      }
      case 'convert-quotation': {
        const q = state.quotations.find(x => x.id === el.dataset.id);
        if (q) {
          q.status = 'Accepted';
          const newId = 'SO-2024-' + String(Math.floor(Math.random() * 900) + 100);
          state.orders.salesOrders.unshift({
            id: newId, customer: q.customer, customerId: q.customerId, products: q.items,
            orderDate: new Date().toISOString().split('T')[0], totalAmount: q.amount,
            paymentStatus: 'Unpaid', fulfillmentStatus: 'Confirmed', deliveryStatus: 'Scheduled'
          });
          showToast('Quotation converted to Sales Order ' + newId);
          renderPage();
        }
        break;
      }
      case 'accept-quotation': {
        const q = state.quotations.find(x => x.id === el.dataset.id);
        if (q) { q.status = 'Accepted'; showToast('Quotation ' + q.id + ' marked as accepted'); renderPage(); }
        break;
      }
      case 'reject-quotation': {
        const q = state.quotations.find(x => x.id === el.dataset.id);
        if (q) { q.status = 'Rejected'; showToast('Quotation ' + q.id + ' rejected', 'warning'); renderPage(); }
        break;
      }
      case 'update-delivery': {
        const d = state.deliveries.find(x => x.id === el.dataset.id);
        if (d) {
          d.status = el.dataset.status;
          if (d.status === 'Delivered') {
            d.proof = { signature: true, photo: true, receiverName: d.customer.split(' ')[0] + ' Rep', remarks: 'Delivered successfully.' };
          }
          showToast('Delivery ' + d.id + ' updated to ' + d.status);
          renderPage();
        }
        break;
      }
      case 'view-proof': {
        const d = state.deliveries.find(x => x.id === el.dataset.id);
        if (d) {
          showModal('Proof of Delivery — ' + d.id, `
            <div class="proof-grid">
              <div class="proof-item ${d.proof.signature ? 'check' : ''}"><div class="proof-placeholder">${d.proof.signature ? '✓ Signed' : 'No Signature'}</div><strong>Customer Signature</strong></div>
              <div class="proof-item ${d.proof.photo ? 'check' : ''}"><div class="proof-placeholder">${d.proof.photo ? '✓ Photo Attached' : 'No Photo'}</div><strong>Delivery Photo</strong></div>
              <div class="proof-item"><label>Receiver</label><p>${d.proof.receiverName || '—'}</p></div>
              <div class="proof-item"><label>Remarks</label><p>${d.proof.remarks || '—'}</p></div>
            </div>`, '<button class="btn btn-secondary" data-action="close-modal">Close</button>');
        }
        break;
      }
      case 'send-message': {
        const input = $('#chat-input');
        const text = input?.value.trim();
        if (!text) return;
        if (!state.messages.chatMessages[state.activeChatChannel]) {
          state.messages.chatMessages[state.activeChatChannel] = [];
        }
        state.messages.chatMessages[state.activeChatChannel].push({
          id: Date.now(), sender: 'You', role: 'Owner', text, time: 'Just now', self: true
        });
        const ch = state.messages.channels.find(c => c.id === state.activeChatChannel);
        if (ch) { ch.lastMessage = text; ch.lastTime = 'Just now'; ch.unread = 0; }
        showToast('Message sent');
        renderPage();
        break;
      }
      case 'send-announcement': {
        const title = $('#ann-title')?.value.trim();
        const message = $('#ann-message')?.value.trim();
        const target = $('#ann-target')?.value;
        if (!title || !message) { showToast('Please fill in title and message', 'error'); return; }
        state.announcements.unshift({
          id: 'ANN-' + String(state.announcements.length + 1).padStart(3, '0'),
          title, message, targetGroup: target, date: new Date().toISOString().split('T')[0]
        });
        showToast('Announcement sent to ' + target);
        renderPage();
        break;
      }
      case 'add-product':
        showModal('Add Product', `
          <div class="form-group"><label>Product Name</label><input type="text" id="new-prod-name"></div>
          <div class="form-row"><div class="form-group"><label>SKU</label><input type="text" id="new-prod-sku"></div>
          <div class="form-group"><label>Category</label><input type="text" id="new-prod-cat"></div></div>
          <div class="form-row"><div class="form-group"><label>Stock</label><input type="number" id="new-prod-stock" value="0"></div>
          <div class="form-group"><label>Unit Price</label><input type="number" id="new-prod-price" step="0.01"></div></div>`,
          `<button class="btn btn-secondary" data-action="close-modal">Cancel</button>
           <button class="btn btn-primary" id="confirm-add-product">Add Product</button>`);
        $('#confirm-add-product').onclick = () => {
          const name = $('#new-prod-name').value.trim();
          if (!name) { showToast('Product name required', 'error'); return; }
          const stock = parseInt($('#new-prod-stock').value) || 0;
          const prod = {
            id: 'P' + String(state.products.length + 1).padStart(3, '0'),
            name, sku: $('#new-prod-sku').value || 'SKU-NEW', barcode: '8901234567' + String(Math.floor(Math.random() * 900) + 100),
            category: $('#new-prod-cat').value || 'General', warehouse: 'Main Warehouse',
            stock, reorderLevel: 50, unitPrice: parseFloat($('#new-prod-price').value) || 0
          };
          updateStockStatus(prod);
          state.products.push(prod);
          closeModal();
          showToast('Product "' + name + '" added');
          renderPage();
        };
        break;
      case 'stock-in':
      case 'stock-out':
      case 'transfer-stock': {
        const isIn = action === 'stock-in';
        const isTransfer = action === 'transfer-stock';
        showModal(isIn ? 'Stock In' : isTransfer ? 'Transfer Stock' : 'Stock Out', `
          <div class="form-group"><label>Product</label><select id="stock-prod">${state.products.map(p => `<option value="${p.id}">${p.name} (${p.stock} in stock)</option>`).join('')}</select></div>
          <div class="form-group"><label>Quantity</label><input type="number" id="stock-qty" min="1" value="10"></div>
          ${isTransfer ? '<div class="form-group"><label>Destination Warehouse</label><select id="stock-dest">' + state.warehouses.map(w => `<option>${w.name}</option>`).join('') + '</select></div>' : ''}`,
          `<button class="btn btn-secondary" data-action="close-modal">Cancel</button>
           <button class="btn btn-primary" id="confirm-stock">Confirm</button>`);
        $('#confirm-stock').onclick = () => {
          const prod = state.products.find(p => p.id === $('#stock-prod').value);
          const qty = parseInt($('#stock-qty').value) || 0;
          if (!prod || qty <= 0) return;
          if (isIn) prod.stock += qty;
          else if (isTransfer) { /* demo: no stock change */ }
          else prod.stock = Math.max(0, prod.stock - qty);
          updateStockStatus(prod);
          closeModal();
          showToast(isIn ? 'Stock in recorded: +' + qty : isTransfer ? 'Transfer initiated' : 'Stock out recorded: -' + qty);
          renderPage();
        };
        break;
      }
      case 'view-barcode': {
        const p = state.products.find(x => x.id === el.dataset.id);
        if (p) {
          showModal('Barcode — ' + p.name, `
            <div style="text-align:center;padding:24px">
              <div style="font-family:monospace;font-size:2rem;letter-spacing:4px;margin-bottom:16px">${p.barcode}</div>
              <div style="background:#f1f5f9;padding:40px;border-radius:8px;font-size:3rem;letter-spacing:2px">| | | | | | | |</div>
              <p style="margin-top:16px;color:var(--text-muted)">${p.sku}</p>
            </div>`, '<button class="btn btn-secondary" data-action="close-modal">Close</button>');
        }
        break;
      }
      case 'view-product': {
        const p = state.products.find(x => x.id === el.dataset.id);
        if (!p) break;
        showModal('Product Details', `
          <div class="detail-grid">
            <div class="detail-item"><label>Product ID</label><span>${p.id}</span></div>
            <div class="detail-item"><label>SKU</label><span>${p.sku}</span></div>
            <div class="detail-item"><label>Barcode</label><span>${p.barcode}</span></div>
            <div class="detail-item"><label>Category</label><span>${p.category}</span></div>
            <div class="detail-item"><label>Warehouse</label><span>${p.warehouse}</span></div>
            <div class="detail-item"><label>Current Stock</label><span>${p.stock}</span></div>
            <div class="detail-item"><label>Reorder Level</label><span>${p.reorderLevel}</span></div>
            <div class="detail-item"><label>Unit Price</label><span>${formatCurrency(p.unitPrice)}</span></div>
            <div class="detail-item"><label>Status</label><span class="${badgeClass(p.status)}">${p.status}</span></div>
          </div>
          <p style="margin-top:8px"><strong>${p.name}</strong></p>`,
          `<button class="btn btn-secondary" data-action="close-modal">Close</button>
           <button class="btn btn-primary" id="view-to-edit-product">Edit Product</button>`);
        $('#view-to-edit-product').onclick = () => {
          closeModal();
          handleAction('edit-product', { dataset: { id: p.id } });
        };
        break;
      }
      case 'edit-product': {
        const p = state.products.find(x => x.id === el.dataset.id);
        if (!p) break;
        const whOptions = state.warehouses.map(w =>
          `<option value="${w.name}" ${p.warehouse === w.name ? 'selected' : ''}>${w.name}</option>`
        ).join('');
        showModal('Edit Product', `
          <div class="form-group"><label>Product Name</label><input type="text" id="edit-prod-name" value="${p.name}"></div>
          <div class="form-row">
            <div class="form-group"><label>SKU</label><input type="text" id="edit-prod-sku" value="${p.sku}"></div>
            <div class="form-group"><label>Category</label><input type="text" id="edit-prod-cat" value="${p.category}"></div>
          </div>
          <div class="form-row">
            <div class="form-group"><label>Warehouse</label><select id="edit-prod-wh">${whOptions}</select></div>
            <div class="form-group"><label>Barcode</label><input type="text" id="edit-prod-barcode" value="${p.barcode}"></div>
          </div>
          <div class="form-row">
            <div class="form-group"><label>Stock</label><input type="number" id="edit-prod-stock" value="${p.stock}" min="0"></div>
            <div class="form-group"><label>Reorder Level</label><input type="number" id="edit-prod-reorder" value="${p.reorderLevel}" min="0"></div>
          </div>
          <div class="form-group"><label>Unit Price (₱)</label><input type="number" id="edit-prod-price" value="${p.unitPrice}" step="0.01" min="0"></div>`,
          `<button class="btn btn-secondary" data-action="close-modal">Cancel</button>
           <button class="btn btn-primary" id="confirm-edit-product">Save Changes</button>`);
        $('#confirm-edit-product').onclick = () => {
          const name = $('#edit-prod-name').value.trim();
          if (!name) { showToast('Product name required', 'error'); return; }
          p.name = name;
          p.sku = $('#edit-prod-sku').value.trim() || p.sku;
          p.category = $('#edit-prod-cat').value.trim() || p.category;
          p.warehouse = $('#edit-prod-wh').value;
          p.barcode = $('#edit-prod-barcode').value.trim() || p.barcode;
          p.stock = Math.max(0, parseInt($('#edit-prod-stock').value) || 0);
          p.reorderLevel = Math.max(0, parseInt($('#edit-prod-reorder').value) || 0);
          p.unitPrice = Math.max(0, parseFloat($('#edit-prod-price').value) || 0);
          updateStockStatus(p);
          closeModal();
          showToast('Product "' + name + '" updated');
          renderPage();
        };
        break;
      }
      case 'delete-product': {
        const p = state.products.find(x => x.id === el.dataset.id);
        if (!p) break;
        showModal('Delete Product', `
          <p>Are you sure you want to delete <strong>${p.name}</strong>?</p>
          <p style="margin-top:12px;color:var(--text-muted);font-size:.875rem">This action cannot be undone in this demo.</p>`,
          `<button class="btn btn-secondary" data-action="close-modal">Cancel</button>
           <button class="btn btn-danger" id="confirm-delete-product">Delete</button>`);
        $('#confirm-delete-product').onclick = () => {
          state.products = state.products.filter(x => x.id !== p.id);
          state.lowStockProducts = state.lowStockProducts.filter(x => x.id !== p.id);
          closeModal();
          showToast('Product "' + p.name + '" deleted', 'warning');
          renderPage();
        };
        break;
      }
      case 'create-quotation':
        showModal('Create Quotation', `
          <div class="form-group"><label>Customer</label><select id="qt-customer">${state.customers.map(c => `<option value="${c.id}">${c.name}</option>`).join('')}</select></div>
          <div class="form-group"><label>Items</label><input type="text" id="qt-items" placeholder="Product descriptions"></div>
          <div class="form-row"><div class="form-group"><label>Amount</label><input type="number" id="qt-amount" step="0.01"></div>
          <div class="form-group"><label>Valid Until</label><input type="date" id="qt-valid"></div></div>`,
          `<button class="btn btn-secondary" data-action="close-modal">Cancel</button>
           <button class="btn btn-primary" id="confirm-qt">Create</button>`);
        $('#confirm-qt').onclick = () => {
          const cust = state.customers.find(c => c.id === $('#qt-customer').value);
          const newId = 'QT-2024-' + String(Math.floor(Math.random() * 900) + 100);
          state.quotations.unshift({
            id: newId, customer: cust.name, customerId: cust.id,
            items: $('#qt-items').value || 'Various items', validUntil: $('#qt-valid').value || '2024-07-31',
            amount: parseFloat($('#qt-amount').value) || 0, status: 'Draft'
          });
          closeModal();
          showToast('Quotation ' + newId + ' created');
          renderPage();
        };
        break;
      case 'add-employee':
        showModal('Add Employee', employeeFormFields(null),
          `<button class="btn btn-secondary" data-action="close-modal">Cancel</button>
           <button class="btn btn-primary" id="confirm-add-employee">Add Employee</button>`);
        $('#confirm-add-employee').onclick = () => {
          const data = readEmployeeForm();
          if (!data) { showToast('Employee name required', 'error'); return; }
          if (data.error) { showToast(data.error, 'error'); return; }
          const newId = 'E' + String(state.employees.length + 1).padStart(3, '0');
          state.employees.push({ id: newId, ...data });
          closeModal();
          showToast('Employee "' + data.name + '" added');
          renderPage();
        };
        break;
      case 'view-employee': {
        const e = state.employees.find(x => x.id === el.dataset.id);
        if (!e) break;
        showModal('Employee Details', `
          <div class="detail-grid">
            <div class="detail-item"><label>Employee ID</label><span>${e.id}</span></div>
            <div class="detail-item"><label>Full Name</label><span>${e.name}</span></div>
            <div class="detail-item"><label>Role</label><span>${e.role}</span></div>
            <div class="detail-item"><label>Department</label><span>${e.department}</span></div>
            <div class="detail-item"><label>Warehouse / Route</label><span>${e.warehouse}</span></div>
            <div class="detail-item"><label>Phone</label><span>${formatPhonePH(e.phone)}</span></div>
            <div class="detail-item"><label>Status</label><span class="${badgeClass(e.status)}">${e.status}</span></div>
          </div>`,
          `<button class="btn btn-secondary" data-action="close-modal">Close</button>
           <button class="btn btn-primary" id="view-to-edit-employee">Edit Employee</button>`);
        $('#view-to-edit-employee').onclick = () => {
          closeModal();
          handleAction('edit-employee', { dataset: { id: e.id } });
        };
        break;
      }
      case 'edit-employee': {
        const e = state.employees.find(x => x.id === el.dataset.id);
        if (!e) break;
        showModal('Edit Employee', employeeFormFields(e),
          `<button class="btn btn-secondary" data-action="close-modal">Cancel</button>
           <button class="btn btn-primary" id="confirm-edit-employee">Save Changes</button>`);
        $('#confirm-edit-employee').onclick = () => {
          const data = readEmployeeForm();
          if (!data) { showToast('Employee name required', 'error'); return; }
          if (data.error) { showToast(data.error, 'error'); return; }
          Object.assign(e, data);
          closeModal();
          showToast('Employee "' + e.name + '" updated');
          renderPage();
        };
        break;
      }
      case 'delete-employee': {
        const e = state.employees.find(x => x.id === el.dataset.id);
        if (!e) break;
        showModal('Delete Employee', `
          <p>Are you sure you want to remove <strong>${e.name}</strong> from the employee list?</p>
          <p style="margin-top:12px;color:var(--text-muted);font-size:.875rem">Delivery assignments in the demo will keep the existing driver name.</p>`,
          `<button class="btn btn-secondary" data-action="close-modal">Cancel</button>
           <button class="btn btn-danger" id="confirm-delete-employee">Delete</button>`);
        $('#confirm-delete-employee').onclick = () => {
          state.employees = state.employees.filter(x => x.id !== e.id);
          closeModal();
          showToast('Employee "' + e.name + '" deleted', 'warning');
          renderPage();
        };
        break;
      }
      case 'save-settings':
        showToast('Settings saved successfully');
        break;
      case 'close-modal':
        closeModal();
        break;
    }
  }

  // Global search
  function setupGlobalSearch() {
    const input = $('#global-search');
    if (!input) return;
    input.oninput = (e) => {
      state.searchQuery = e.target.value;
      const searchable = ['inventory', 'customers', 'orders', 'quotations', 'invoices', 'payments', 'employees'];
      if (searchable.includes(state.currentPage)) renderPage();
    };
  }

  // Login
  function setupLogin() {
    $('#demo-login-btn').onclick = () => {
      $('#login-screen').classList.add('hidden');
      $('#app').classList.remove('hidden');
      renderSidebar();
      renderPage();
      setupGlobalSearch();
    };
  }

  // Mobile menu
  function setupMobileMenu() {
    $('#menu-toggle').onclick = () => {
      if ($('#sidebar').classList.contains('open')) closeSidebar();
      else openSidebar();
    };
    $('#sidebar-overlay').onclick = closeSidebar;
    window.addEventListener('resize', () => {
      if (window.innerWidth > 768) {
        closeSidebar();
        state.chatMobileFocus = false;
      }
    });
  }

  // Init
  document.addEventListener('DOMContentLoaded', () => {
    setupLogin();
    setupMobileMenu();
  });
})();
