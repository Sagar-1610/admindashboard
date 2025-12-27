import { mockProducts, dashboardStats } from './mockData.js';

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

let products = [...mockProducts];

export const authAPI = {
  login: async (credentials) => {
    await delay(800);

    if (credentials.email === 'admin@yopmail.com' && credentials.password === 'admin123') {
      return {
        token: 'mock_jwt_token_' + Date.now(),
        user: {
          id: 'user_001',
          email: credentials.email,
          name: 'Admin User'
        }
      };
    }

    throw new Error('Invalid credentials');
  }
};

export const dashboardAPI = {
  getStats: async () => {
    await delay(600);
    return {
      ...dashboardStats,
      totalProducts: products.length
    };
  }
};

export const productsAPI = {
  getAll: async (page = 1, limit = 10, search = '') => {
    await delay(700);

    let filteredProducts = [...products];

    if (search) {
      const searchLower = search.toLowerCase();
      filteredProducts = filteredProducts.filter(p =>
        p.name.toLowerCase().includes(searchLower) ||
        p.category.toLowerCase().includes(searchLower)
      );
    }

    const start = (page - 1) * limit;
    const end = start + limit;
    const paginatedProducts = filteredProducts.slice(start, end);

    return {
      products: paginatedProducts,
      total: filteredProducts.length,
      page,
      limit
    };
  },

  getById: async (id) => {
    await delay(500);
    const product = products.find(p => p.id === id);
    if (!product) throw new Error('Product not found');
    return product;
  },

  create: async (productData) => {
    await delay(800);
    const newProduct = {
      ...productData,
      id: `prod_${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    products.unshift(newProduct);
    return newProduct;
  },

  update: async (id, productData) => {
    await delay(800);
    const index = products.findIndex(p => p.id === id);
    if (index === -1) throw new Error('Product not found');

    products[index] = { ...products[index], ...productData };
    return products[index];
  },

  delete: async (id) => {
    await delay(600);
    const index = products.findIndex(p => p.id === id);
    if (index === -1) throw new Error('Product not found');
    products.splice(index, 1);
  }
};
