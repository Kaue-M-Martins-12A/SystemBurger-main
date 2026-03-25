-- Script de criação do Banco de Dados para MySQL
CREATE DATABASE IF NOT EXISTS systemburger;
USE systemburger;

-- Tabela de Usuários
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    profile_picture VARCHAR(255),
    address TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Tabela de Produtos
CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    image VARCHAR(255),
    category VARCHAR(50),
    status VARCHAR(50) DEFAULT 'Disponível',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Tabela de Pedidos
CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    total DECIMAL(10, 2) NOT NULL,
    status VARCHAR(50) NOT NULL DEFAULT 'Pendente',
    address TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- Tabela de Itens do Pedido
CREATE TABLE IF NOT EXISTS order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- Tabela de Carrinho Temporário (Opcional, se o frontend usar o banco)
CREATE TABLE IF NOT EXISTS cart_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- Inserir produtos iniciais
INSERT INTO products (name, description, price, image, category) VALUES
('X-Burger Clássico', 'Hambúrguer de 180g, queijo cheddar, alface, tomate e molho especial.', 25.0, 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=60', 'burgers'),
('Duplo Bacon', 'Dois hambúrgueres de 180g, muito queijo cheddar e fatias crocantes de bacon.', 32.0, 'https://images.unsplash.com/photo-1594212586737-08c407842dd7?auto=format&fit=crop&w=500&q=60', 'burgers'),
('Frango Crocante', 'Peito de frango empanado, maionese temperada e alface americana.', 22.0, 'https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?auto=format&fit=crop&w=500&q=60', 'burgers'),
('Batata Frita', 'Porção individual de batatas fritas crocantes.', 12.0, 'https://images.unsplash.com/photo-1573080493719-44933d980456?auto=format&fit=crop&w=500&q=60', 'acompanhamentos'),
('Anéis de Cebola', 'Porção de anéis de cebola crocantes.', 15.0, 'https://images.unsplash.com/photo-1639024471283-035188835111?auto=format&fit=crop&w=500&q=60', 'acompanhamentos'),
('Refrigerante Lata', 'Lata 350ml (Coca-Cola, Guaraná, Fanta).', 6.0, 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=500&q=60', 'bebidas'),
('Suco Natural', 'Suco de laranja feito na hora 400ml.', 8.0, 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=500&q=60', 'bebidas'),
('Brownie Especial', 'Brownie de chocolate belga com nozes.', 14.0, 'https://images.unsplash.com/photo-1589119908995-c6837fa14878?auto=format&fit=crop&w=500&q=60', 'sobremesas'),
('Milkshake Morango', 'Milkshake cremoso com calda de morango.', 18.0, 'https://images.unsplash.com/photo-1553787499-6f913386001c?auto=format&fit=crop&w=500&q=60', 'sobremesas');
