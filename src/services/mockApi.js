import { MOCK_USERS, MOCK_PRODUCTS, MOCK_DASHBOARD_KPI, MOCK_SALES_TREND, MOCK_TRAFFIC_SOURCES, MOCK_CATEGORY_DISTRIBUTION } from '../constants/mockData';
import { generateMockToken } from '../utils/jwt';
import { storage } from '../utils/storage';

// Initialize persistent state in localStorage if empty
const initMockDB = () => {
  if (!storage.get('hv_db_users')) {
    storage.set('hv_db_users', MOCK_USERS);
  }
  if (!storage.get('hv_db_products')) {
    storage.set('hv_db_products', MOCK_PRODUCTS);
  }
};

initMockDB();

const delay = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms));

export const mockApi = {
  // --- AUTH ---
  login: async (email, password) => {
    await delay(400);
    const users = storage.get('hv_db_users', MOCK_USERS);
    const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase()) || {
      id: 'usr-admin-demo',
      name: 'Aarav Sharma',
      email: email,
      role: 'Admin',
      status: 'Active',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80',
    };

    if (password === 'invalid') {
      throw { response: { status: 401, data: { message: 'Invalid credentials provided.' } } };
    }

    const token = generateMockToken(user);
    return { token, user };
  },

  getCurrentUser: async () => {
    await delay(200);
    const users = storage.get('hv_db_users', MOCK_USERS);
    return users[0];
  },

  // --- USERS MODULE ---
  getUsers: async ({ page = 1, limit = 10, search = '', role = '', status = '', sortBy = 'createdDate', sortOrder = 'desc' }) => {
    await delay(300);
    let users = storage.get('hv_db_users', MOCK_USERS);

    if (search) {
      const q = search.toLowerCase();
      users = users.filter((u) => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q) || u.phone.includes(q));
    }

    if (role && role !== 'All') {
      users = users.filter((u) => u.role === role);
    }

    if (status && status !== 'All') {
      users = users.filter((u) => u.status === status);
    }

    users.sort((a, b) => {
      let valA = a[sortBy] || '';
      let valB = b[sortBy] || '';
      if (typeof valA === 'string') valA = valA.toLowerCase();
      if (typeof valB === 'string') valB = valB.toLowerCase();
      if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
      if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

    const totalItems = users.length;
    const totalPages = Math.ceil(totalItems / limit) || 1;
    const startIdx = (page - 1) * limit;
    const paginatedItems = users.slice(startIdx, startIdx + limit);

    return {
      data: paginatedItems,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        totalItems,
        totalPages,
      },
    };
  },

  createUser: async (userData) => {
    await delay(400);
    const users = storage.get('hv_db_users', MOCK_USERS);
    const newUser = {
      id: `usr-${Date.now()}`,
      createdDate: new Date().toISOString().split('T')[0],
      avatar: userData.avatar || `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80`,
      lastActive: 'Just now',
      ...userData,
    };
    const updated = [newUser, ...users];
    storage.set('hv_db_users', updated);
    return newUser;
  },

  updateUser: async (id, userData) => {
    await delay(350);
    const users = storage.get('hv_db_users', MOCK_USERS);
    const idx = users.findIndex((u) => u.id === id);
    if (idx === -1) throw { response: { status: 404, data: { message: 'User not found' } } };
    users[idx] = { ...users[idx], ...userData };
    storage.set('hv_db_users', users);
    return users[idx];
  },

  deleteUser: async (id) => {
    await delay(300);
    let users = storage.get('hv_db_users', MOCK_USERS);
    users = users.filter((u) => u.id !== id);
    storage.set('hv_db_users', users);
    return { success: true, id };
  },

  // --- PRODUCTS MODULE ---
  getProducts: async ({ page = 1, limit = 10, search = '', category = '', status = '', sortBy = 'name', sortOrder = 'asc' }) => {
    await delay(300);
    let products = storage.get('hv_db_products', MOCK_PRODUCTS);

    if (search) {
      const q = search.toLowerCase();
      products = products.filter((p) => p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
    }

    if (category && category !== 'All') {
      products = products.filter((p) => p.category === category);
    }

    if (status && status !== 'All') {
      products = products.filter((p) => p.status === status);
    }

    products.sort((a, b) => {
      let valA = a[sortBy] ?? '';
      let valB = b[sortBy] ?? '';
      if (typeof valA === 'string') valA = valA.toLowerCase();
      if (typeof valB === 'string') valB = valB.toLowerCase();
      if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
      if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

    const totalItems = products.length;
    const totalPages = Math.ceil(totalItems / limit) || 1;
    const startIdx = (page - 1) * limit;
    const paginatedItems = products.slice(startIdx, startIdx + limit);

    return {
      data: paginatedItems,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        totalItems,
        totalPages,
      },
    };
  },

  createProduct: async (productData) => {
    await delay(400);
    const products = storage.get('hv_db_products', MOCK_PRODUCTS);
    const newProduct = {
      id: `prd-${Date.now()}`,
      rating: 4.5,
      sales: 0,
      image: productData.image || 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=300&auto=format&fit=crop&q=80',
      ...productData,
    };
    const updated = [newProduct, ...products];
    storage.set('hv_db_products', updated);
    return newProduct;
  },

  updateProduct: async (id, productData) => {
    await delay(350);
    const products = storage.get('hv_db_products', MOCK_PRODUCTS);
    const idx = products.findIndex((p) => p.id === id);
    if (idx === -1) throw { response: { status: 404, data: { message: 'Product not found' } } };
    products[idx] = { ...products[idx], ...productData };
    storage.set('hv_db_products', products);
    return products[idx];
  },

  deleteProduct: async (id) => {
    await delay(300);
    let products = storage.get('hv_db_products', MOCK_PRODUCTS);
    products = products.filter((p) => p.id !== id);
    storage.set('hv_db_products', products);
    return { success: true, id };
  },

  // --- ANALYTICS & REPORTS ---
  getAnalyticsOverview: async () => {
    await delay(300);
    return {
      kpi: MOCK_DASHBOARD_KPI,
      salesTrend: MOCK_SALES_TREND,
      trafficSources: MOCK_TRAFFIC_SOURCES,
      categoryDistribution: MOCK_CATEGORY_DISTRIBUTION,
    };
  },

  generateReport: async (type = 'sales') => {
    await delay(400);
    if (type === 'users') return storage.get('hv_db_users', MOCK_USERS);
    if (type === 'products') return storage.get('hv_db_products', MOCK_PRODUCTS);
    return [
      { ReportID: 'REP-IND-001', Date: '2024-05-01', Location: 'Bengaluru Tech Park', Category: 'Enterprise Sales', Amount: '₹42,50,000.00', Status: 'Completed' },
      { ReportID: 'REP-IND-002', Date: '2024-05-02', Location: 'Mumbai Corporate Hub', Category: 'SaaS Subscriptions', Amount: '₹18,90,000.00', Status: 'Completed' },
      { ReportID: 'REP-IND-003', Date: '2024-05-03', Location: 'Delhi NCR Hub', Category: 'Hardware Licenses', Amount: '₹34,20,000.00', Status: 'Processing' },
      { ReportID: 'REP-IND-004', Date: '2024-05-04', Location: 'Hyderabad Cyberabad', Category: 'Cloud Deployments', Amount: '₹58,00,000.00', Status: 'Completed' },
    ];
  },
};
