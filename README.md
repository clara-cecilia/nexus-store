<div align="center">

<h1>🛍️ Nexus Tech Store</h1>

<p>
<strong>Plataforma de e-commerce moderna e minimalista focada em tecnologia high-end.</strong>
</p>

<p>
<a href="#-sobre-o-projeto">Sobre</a> •
<a href="#-funcionalidades-principais">Funcionalidades</a> •
<a href="#-acesso-ao-painel-administrativo">Admin</a> •
<a href="#-como-rodar-o-projeto">Instalação</a>
</p>

</div>

<br />

Nota: Este é um projeto de portfólio demonstrando uma aplicação Full Stack com integração de API REST. O projeto possui um "Modo Demo" que permite a visualização do frontend mesmo sem o backend rodando (útil para hospedagem estática).

📖 Sobre o Projeto

A Nexus Tech Store é uma plataforma de e-commerce moderna e minimalista focada em produtos de tecnologia high-end. O projeto simula uma experiência completa de compra, desde a navegação por categorias até o checkout, incluindo um painel administrativo robusto para gestão de produtos.

✨ Funcionalidades Principais

 Frontend Moderno: Interface responsiva construída com React e estilizada com Tailwind CSS.

 Backend API: Servidor Python (Flask) que gerencia o catálogo de produtos.

 Modo Híbrido: O frontend detecta automaticamente se a API está offline e ativa dados de demonstração.

 Carrinho de Compras: Gestão de estado em tempo real.

 Painel Administrativo: CRUD completo (Criar, Ler, Editar, Excluir) de produtos protegido por senha.

🔐 Acesso ao Painel Administrativo

Para acessar a área de gestão, clique no ícone de cadeado (🔒) na barra de navegação.

🔐Credencial
Login: adm1
Senha: 1234

🛠️ Tecnologias Utilizadas

Frontend: React, Vite, Tailwind CSS, Lucide Icons.

Backend: Python, Flask, Flask-CORS.

🚀 Como Rodar o Projeto

Este projeto consiste em duas partes que idealmente rodam juntas.

Pré-requisitos

Node.js instalado.

Python instalado.

Passo 1: Backend (API Python)

Abra um terminal na raiz do projeto:

# Instale as dependências
pip install flask flask-cors

# Inicie o servidor
python backend/app.py


O servidor iniciará em: http://127.0.0.1:5000

Passo 2: Frontend (React)

Abra um segundo terminal:

# Instale as dependências
npm install

# Inicie o site
npm run dev


O site estará disponível em: http://localhost:5173

📬 Contato

Desenvolvido por Clara Cecilia.

<div align="center">
Desenvolvido com 💜 e React
</div>
