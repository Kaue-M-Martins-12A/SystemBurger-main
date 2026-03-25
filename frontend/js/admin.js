/**
 * Admin Dashboard Logic v2
 * Handles Catalog Filtering, Search, and CRUD
 */

const Admin = {
    allProducts: [],
    filteredProducts: [],
    currentCategory: 'all',
    searchQuery: '',

    init: function() {
        this.fetchProducts();
        this.setupForm();
    },

    fetchProducts: async function() {
        try {
            const response = await fetch('/api/products');
            this.allProducts = await response.json();
            this.applyFilters();
        } catch (error) {
            console.error('Error fetching products:', error);
        }
    },

    applyFilters: function() {
        this.filteredProducts = this.allProducts.filter(p => {
            const matchesCategory = this.currentCategory === 'all' || p.category === this.currentCategory;
            const matchesSearch = p.name.toLowerCase().includes(this.searchQuery.toLowerCase());
            return matchesCategory && matchesSearch;
        });
        this.renderTable();
    },

    handleSearch: function(query) {
        this.searchQuery = query;
        this.applyFilters();
    },

    filterByCategory: function(category, btn) {
        this.currentCategory = category;
        
        // Update tabs
        const tabs = document.querySelectorAll('.tab-btn');
        tabs.forEach(t => t.classList.remove('active'));
        if (btn) btn.classList.add('active');

        this.applyFilters();
    },

    renderTable: function() {
        const tbody = document.getElementById('products-tbody');
        if (!tbody) return;

        if (this.filteredProducts.length === 0) {
            tbody.innerHTML = '<tr><td colspan="5" style="text-align: center; padding: 40px; color: #888;">Nenhum produto encontrado.</td></tr>';
            return;
        }

        tbody.innerHTML = this.filteredProducts.map(p => `
            <tr>
                <td>
                    <div class="product-cell">
                        <img src="${p.image || 'https://via.placeholder.com/45'}" alt="${p.name}">
                        <span>${p.name}</span>
                    </div>
                </td>
                <td>${this.formatCategory(p.category)}</td>
                <td>R$ ${parseFloat(p.price).toFixed(2).replace('.', ',')}</td>
                <td><span class="status-badge">${p.status || 'Disponível'}</span></td>
                <td>
                    <span class="action-link" onclick="Admin.editProduct(${p.id})">Editar</span>
                </td>
            </tr>
        `).join('');
    },

    formatCategory: function(cat) {
        const cats = {
            'burgers': 'Hambúrgueres',
            'acompanhamentos': 'Acompanhamentos',
            'bebidas': 'Bebidas',
            'sobremesas': 'Sobremesas'
        };
        return cats[cat] || cat || 'Geral';
    },

    showAddForm: function() {
        this.resetForm();
        document.getElementById('form-overlay').style.display = 'flex';
    },

    editProduct: function(id) {
        const p = this.allProducts.find(item => item.id === id);
        if (!p) return;

        document.getElementById('form-title').textContent = 'Editar Produto';
        document.getElementById('product-id').value = p.id;
        document.getElementById('p-name').value = p.name;
        document.getElementById('p-desc').value = p.description || '';
        document.getElementById('p-price').value = p.price;
        document.getElementById('p-category').value = p.category || 'burgers';
        document.getElementById('p-status').value = p.status || 'Disponível';
        document.getElementById('p-image').value = p.image || '';

        document.getElementById('form-overlay').style.display = 'flex';
    },

    hideForm: function() {
        document.getElementById('form-overlay').style.display = 'none';
    },

    setupForm: function() {
        const form = document.getElementById('product-form');
        if (!form) return;

        form.onsubmit = async (e) => {
            e.preventDefault();
            await this.saveProduct();
        };
    },

    saveProduct: async function() {
        const id = document.getElementById('product-id').value;
        const product = {
            name: document.getElementById('p-name').value,
            description: document.getElementById('p-desc').value,
            price: document.getElementById('p-price').value,
            category: document.getElementById('p-category').value,
            status: document.getElementById('p-status').value,
            image: document.getElementById('p-image').value
        };

        const method = id ? 'PUT' : 'POST';
        const url = id ? `/api/products/${id}` : '/api/products';

        try {
            const response = await fetch(url, {
                method: method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(product)
            });

            if (response.ok) {
                this.hideForm();
                this.fetchProducts();
            } else {
                const data = await response.json();
                alert('Erro: ' + (data.error || 'Falha ao salvar.'));
            }
        } catch (error) {
            console.error('Save error:', error);
        }
    },

    resetForm: function() {
        document.getElementById('form-title').textContent = 'Adicionar Produto';
        document.getElementById('product-id').value = '';
        document.getElementById('product-form').reset();
    }
};

document.addEventListener('DOMContentLoaded', () => Admin.init());
window.Admin = Admin;
