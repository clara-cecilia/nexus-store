from flask import Flask, jsonify, request
from flask_cors import CORS
import time

app = Flask(__name__)
# Habilita CORS para permitir que o React converse com o Python
CORS(app)

# Banco de dados simulado em memória
PRODUCTS_DB = [
    {
        "id": 1,
        "name": "Lumina Noise Cancel",
        "price": 1299.00,
        "category": "Audio",
        "image": "https://placehold.co/600x600/f3f4f6/1f2937?text=Headphone+Pro",
        "description": "Imersão total com cancelamento de ruído adaptativo e 30h de bateria.",
        "rating": 4.8
    },
    {
        "id": 2,
        "name": "K-Type Mechanical",
        "price": 850.00,
        "category": "Periféricos",
        "image": "https://placehold.co/600x600/f3f4f6/1f2937?text=Keyboard+Mech",
        "description": "Switches táteis silenciosos em um corpo de alumínio aeroespacial.",
        "rating": 4.9
    },
    {
        "id": 3,
        "name": "Nexus Watch Ultra",
        "price": 1999.00,
        "category": "Wearables",
        "image": "https://placehold.co/600x600/f3f4f6/1f2937?text=Watch+Ultra",
        "description": "Monitoramento de saúde avançado e design unibody em titânio.",
        "rating": 4.7
    },
    {
        "id": 4,
        "name": "Pure Air Purifier",
        "price": 649.00,
        "category": "Home",
        "image": "https://placehold.co/600x600/f3f4f6/1f2937?text=Air+Purifier",
        "description": "Design minimalista que limpa o ar silenciosamente. Integração IoT.",
        "rating": 4.5
    },
    {
        "id": 5,
        "name": "Ergo Chair Pro",
        "price": 2499.00,
        "category": "Office",
        "image": "https://placehold.co/600x600/f3f4f6/1f2937?text=Ergo+Chair",
        "description": "Suporte lombar dinâmico e malha respirável de alta resistência.",
        "rating": 4.9
    },
    {
        "id": 6,
        "name": "Dock Station Thunder",
        "price": 450.00,
        "category": "Periféricos",
        "image": "https://placehold.co/600x600/f3f4f6/1f2937?text=Dock+Station",
        "description": "Conecte tudo com apenas um cabo. 12 portas de expansão rápida.",
        "rating": 4.6
    },
    {
        "id": 7,
        "name": "Stream Deck X",
        "price": 799.00,
        "category": "Periféricos",
        "image": "https://placehold.co/600x600/f3f4f6/1f2937?text=Stream+Deck",
        "description": "Controle total da sua stream com 15 teclas LCD personalizáveis.",
        "rating": 4.8
    },
    {
        "id": 8,
        "name": "Smart Bulb RGB",
        "price": 129.00,
        "category": "Home",
        "image": "https://placehold.co/600x600/f3f4f6/1f2937?text=Smart+Bulb",
        "description": "Iluminação inteligente com 16 milhões de cores e controle por voz.",
        "rating": 4.5
    },
     {
        "id": 9,
        "name": "Monitor 4K Ultra",
        "price": 3500.00,
        "category": "Office",
        "image": "https://placehold.co/600x600/f3f4f6/1f2937?text=Monitor+4K",
        "description": "Precisão de cor inigualável e resolução 4K para criadores.",
        "rating": 4.9
    },
     {
        "id": 10,
        "name": "Earbuds Pro",
        "price": 899.00,
        "category": "Audio",
        "image": "https://placehold.co/600x600/f3f4f6/1f2937?text=Earbuds",
        "description": "Som de estúdio no seu bolso. Cancelamento de ruído ativo.",
        "rating": 4.7
    }
]

@app.route('/')
def home():
    return "Servidor Python rodando! 🐍"

# --- ROTAS DE PRODUTOS ---

@app.route('/api/products', methods=['GET'])
def get_products():
    category = request.args.get('category')
    time.sleep(0.5) # Simula delay
    if category and category != "Todos":
        filtered = [p for p in PRODUCTS_DB if p['category'] == category]
        return jsonify(filtered)
    return jsonify(PRODUCTS_DB)

@app.route('/api/products', methods=['POST'])
def add_product():
    """Adiciona um novo produto"""
    new_product = request.json
    # Gera um ID novo (pega o maior ID atual e soma 1)
    new_id = max([p['id'] for p in PRODUCTS_DB]) + 1 if PRODUCTS_DB else 1
    
    new_product['id'] = new_id
    new_product['rating'] = 5.0 # Valor padrão
    if 'image' not in new_product or not new_product['image']:
        new_product['image'] = "https://placehold.co/600x600/e2e8f0/1e293b?text=New+Product"
        
    PRODUCTS_DB.append(new_product)
    return jsonify(new_product), 201

@app.route('/api/products/<int:product_id>', methods=['PUT'])
def update_product(product_id):
    """Edita um produto existente"""
    data = request.json
    for product in PRODUCTS_DB:
        if product['id'] == product_id:
            product.update(data)
            return jsonify(product)
    return jsonify({"error": "Produto não encontrado"}), 404

@app.route('/api/products/<int:product_id>', methods=['DELETE'])
def delete_product(product_id):
    """Remove um produto"""
    global PRODUCTS_DB
    PRODUCTS_DB = [p for p in PRODUCTS_DB if p['id'] != product_id]
    return jsonify({"message": "Produto deletado com sucesso"})

# --- ROTAS EXTRAS ---

@app.route('/api/subscribe', methods=['POST'])
def subscribe():
    data = request.json
    email = data.get('email')
    if not email: return jsonify({"error": "Email é obrigatório"}), 400
    print(f"Novo inscrito: {email}")
    return jsonify({"message": "Inscrição realizada com sucesso!"})

if __name__ == '__main__':
    app.run(debug=True, port=5000)