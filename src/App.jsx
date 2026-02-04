import React, { useState, useEffect } from 'react';
import { ShoppingBag, X, Menu, Search, Star, ArrowRight, ShieldCheck, Zap, Truck, AlertCircle, CheckCircle, Loader2, Play, Lock, Mail, Phone, MapPin, User, LayoutDashboard, Package, Settings, LogOut, TrendingUp, DollarSign, Activity, Calendar, Plus, Trash2, Edit, ChevronRight } from 'lucide-react';

const CATEGORIES = ["Todos", "Audio", "Periféricos", "Wearables", "Home", "Office"];

// --- DADOS DE FALLBACK (Modo Demo) ---
const MOCK_PRODUCTS = [
    { id: 1, name: "Lumina Noise Cancel", price: 1299.00, category: "Audio", description: "Imersão total com cancelamento de ruído adaptativo e 30h de bateria.", rating: 4.8 },
    { id: 2, name: "K-Type Mechanical", price: 850.00, category: "Periféricos", description: "Switches táteis silenciosos em um corpo de alumínio aeroespacial.", rating: 4.9 },
    { id: 3, name: "Nexus Watch Ultra", price: 1999.00, category: "Wearables", description: "Monitoramento de saúde avançado e design unibody em titânio.", rating: 4.7 },
    { id: 4, name: "Pure Air Purifier", price: 649.00, category: "Home", description: "Design minimalista que limpa o ar silenciosamente. Integração IoT.", rating: 4.5 },
    { id: 5, name: "Ergo Chair Pro", price: 2499.00, category: "Office", description: "Suporte lombar dinâmico e malha respirável de alta resistência.", rating: 4.9 },
    { id: 6, name: "Dock Station Thunder", price: 450.00, category: "Periféricos", description: "Conecte tudo com apenas um cabo. 12 portas de expansão rápida.", rating: 4.6 },
    { id: 7, name: "Stream Deck X", price: 799.00, category: "Periféricos", description: "Controle total da sua stream com 15 teclas LCD personalizáveis.", rating: 4.8 },
    { id: 8, name: "Smart Bulb RGB", price: 129.00, category: "Home", description: "Iluminação inteligente com 16 milhões de cores e controle por voz.", rating: 4.5 },
    { id: 9, name: "Monitor 4K Ultra", price: 3500.00, category: "Office", description: "Precisão de cor inigualável e resolução 4K para criadores.", rating: 4.9 },
    { id: 10, name: "Earbuds Pro", price: 899.00, category: "Audio", description: "Som de estúdio no seu bolso. Cancelamento de ruído ativo.", rating: 4.7 }
];

// --- MAPA DE IMAGENS REAIS ---
const IMAGE_MAP = {
  "Lumina Noise Cancel": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
  "K-Type Mechanical": "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=800&q=80",
  "Nexus Watch Ultra": "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=800&q=80",
  "Pure Air Purifier": "https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=800&q=80",
  "Ergo Chair Pro": "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&w=800&q=80",
  "Dock Station Thunder": "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=800&q=80",
  "Stream Deck X": "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=800&q=80", 
  "Smart Bulb RGB": "https://images.unsplash.com/photo-1550989460-0adf9ea622e2?auto=format&fit=crop&w=800&q=80",
  "Monitor 4K Ultra": "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80",
  "Earbuds Pro": "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80"
};

// --- COMPONENTES AUXILIARES ---
const Toast = ({ message, type, onClose }) => {
  useEffect(() => { const timer = setTimeout(onClose, 3000); return () => clearTimeout(timer); }, [onClose]);
  const bgColors = { success: "bg-emerald-500", error: "bg-rose-500", info: "bg-blue-500", warning: "bg-amber-500" };
  return (
    <div className={`fixed top-24 right-6 z-[80] ${bgColors[type]} text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 animate-fade-in-left transition-all transform hover:scale-105 backdrop-blur-sm bg-opacity-95`}>
      {type === 'success' ? <CheckCircle size={20} /> : type === 'warning' ? <AlertCircle size={20} /> : <AlertCircle size={20} />}
      <span className="font-semibold text-sm">{message}</span>
      <button onClick={onClose} className="ml-2 hover:bg-white/20 rounded-full p-1"><X size={14} /></button>
    </div>
  );
};

// --- MODAL DE PRODUTO (CRIAR/EDITAR) ---
const ProductModal = ({ isOpen, onClose, onSave, productToEdit }) => {
  const [formData, setFormData] = useState({ name: '', price: '', category: 'Audio', description: '', image: '' });

  useEffect(() => {
    if (productToEdit) setFormData(productToEdit);
    else setFormData({ name: '', price: '', category: 'Audio', description: '', image: '' });
  }, [productToEdit, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const price = typeof formData.price === 'string' ? parseFloat(formData.price.replace('R$', '').replace(',', '.')) : formData.price;
    onSave({ ...formData, price });
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" onClick={onClose} />
      <div className="relative bg-white w-full max-w-lg p-8 rounded-3xl shadow-2xl animate-fade-in-up max-h-[90vh] overflow-y-auto">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-black transition-colors"><X size={20} /></button>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">{productToEdit ? 'Editar Produto' : 'Novo Produto'}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div><label className="block text-xs font-bold text-gray-500 uppercase mb-1">Nome</label><input type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-black" required /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-xs font-bold text-gray-500 uppercase mb-1">Preço</label><input type="number" step="0.01" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-black" required /></div>
            <div><label className="block text-xs font-bold text-gray-500 uppercase mb-1">Categoria</label><select value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-black">{CATEGORIES.filter(c => c !== "Todos").map(c => (<option key={c} value={c}>{c}</option>))}</select></div>
          </div>
          <div><label className="block text-xs font-bold text-gray-500 uppercase mb-1">Descrição</label><textarea value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-black h-24 resize-none" required /></div>
          <button type="submit" className="w-full bg-black text-white font-bold py-4 rounded-xl hover:bg-gray-800 transition-all flex justify-center mt-4">{productToEdit ? 'Salvar' : 'Criar'}</button>
        </form>
      </div>
    </div>
  );
};

// --- ADMIN LOGIN MODAL ---
const AdminLoginModal = ({ isOpen, onClose, onLogin }) => {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    await new Promise(r => setTimeout(r, 800));
    if (user === "adm1" && pass === "1234") { onLogin(); onClose(); setUser(""); setPass(""); } 
    else { setError("Credenciais inválidas."); }
    setIsLoading(false);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" onClick={onClose} />
      <div className="relative bg-white w-full max-w-sm p-8 rounded-3xl shadow-2xl animate-fade-in-up">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-black transition-colors"><X size={20} /></button>
        <div className="text-center mb-8"><div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-4"><Lock size={32} /></div><h2 className="text-2xl font-bold text-gray-900">Acesso Restrito</h2><p className="text-gray-500 text-sm">Painel Administrativo Nexus</p></div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div><label className="text-xs font-bold text-gray-500 uppercase ml-1">Login</label><div className="relative"><User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" /><input type="text" value={user} onChange={(e) => setUser(e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-12 pr-4 py-3 focus:outline-none focus:border-black" placeholder="Usuário" /></div></div>
          <div><label className="text-xs font-bold text-gray-500 uppercase ml-1">Senha</label><div className="relative"><Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" /><input type="password" value={pass} onChange={(e) => setPass(e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-12 pr-4 py-3 focus:outline-none focus:border-black" placeholder="••••••" /></div></div>
          {error && (<div className="text-rose-500 text-xs font-medium bg-rose-50 p-3 rounded-lg flex items-center gap-2"><AlertCircle size={14} /> {error}</div>)}
          <button type="submit" disabled={isLoading} className="w-full bg-black text-white font-bold py-4 rounded-xl hover:bg-gray-800 transition-all flex justify-center">{isLoading ? <Loader2 className="animate-spin" /> : "Entrar"}</button>
        </form>
      </div>
    </div>
  );
};

// --- COMPONENTS ---
const Navbar = ({ cartCount, onOpenCart, isAdmin, onAdminClick, onLogout }) => (
  <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-b border-white/20 z-50 transition-all duration-300">
    <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
      <div className="flex items-center gap-4"><button className="md:hidden p-2 hover:bg-gray-100 rounded-full"><Menu size={20} /></button><h1 className="text-2xl font-black tracking-tighter text-gray-900 cursor-pointer select-none" onClick={() => window.scrollTo({top:0, behavior:'smooth'})}>NEXUS<span className="text-emerald-500">.</span></h1></div>
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-500">
        {!isAdmin && (<><button onClick={() => document.getElementById('shop').scrollIntoView({behavior: 'smooth'})} className="hover:text-black transition-colors">Produtos</button><button onClick={() => document.getElementById('launch').scrollIntoView({behavior: 'smooth'})} className="hover:text-black transition-colors">Lançamentos</button><button onClick={() => document.getElementById('support').scrollIntoView({behavior: 'smooth'})} className="hover:text-black transition-colors">Suporte</button></>)}
      </div>
      <div className="flex items-center gap-3">
        {isAdmin ? (<div className="flex items-center gap-4 bg-gray-100 pl-4 pr-1 py-1 rounded-full"><span className="text-xs font-bold text-gray-600">Admin</span><button onClick={onLogout} className="p-2 bg-white rounded-full shadow-sm hover:text-rose-600 transition-colors" title="Sair"><LogOut size={16} /></button></div>) : (<button onClick={onAdminClick} className="p-2 hover:bg-gray-100 rounded-full text-gray-400 hover:text-gray-900 transition-colors" title="Acesso Admin"><Lock size={20} /></button>)}
        <div className="h-6 w-px bg-gray-200 mx-1"></div>
        <button className="p-2 hover:bg-gray-100 rounded-full transition-colors"><Search size={20} className="text-gray-700" /></button>
        {!isAdmin && (<button onClick={onOpenCart} className="relative p-2 hover:bg-gray-100 rounded-full transition-colors group"><ShoppingBag size={20} className="text-gray-700 group-hover:scale-105 transition-transform" />{cartCount > 0 && (<span className="absolute top-1 right-0 bg-black text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full animate-bounce-short">{cartCount}</span>)}</button>)}
      </div>
    </div>
  </nav>
);

const AdminDashboard = ({ products, onCreate, onEdit, onDelete, isDemo }) => (
  <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto min-h-screen animate-fade-in">
    {isDemo && (
      <div className="mb-8 bg-amber-50 border border-amber-200 p-4 rounded-xl flex items-center gap-3 text-amber-800">
        <AlertCircle size={24} />
        <div>
          <p className="font-bold">Modo Demo Ativo (Backend Offline)</p>
          <p className="text-sm">As alterações feitas aqui não serão salvas permanentemente pois o servidor Python não foi detectado.</p>
        </div>
      </div>
    )}
    <div className="flex justify-between items-center mb-10"><div><h2 className="text-3xl font-bold text-gray-900">Dashboard</h2><p className="text-gray-500">Gerenciamento completo da loja.</p></div><div className="flex gap-3"><button onClick={onCreate} className="bg-black text-white px-6 py-3 rounded-lg font-bold hover:bg-gray-800 transition-colors flex items-center gap-2 shadow-lg shadow-gray-200"><Plus size={18} /> Novo Produto</button></div></div>
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
      {[{ label: "Receita Total", val: "R$ 48.250", icon: DollarSign, color: "bg-emerald-100 text-emerald-600", trend: "+12%" }, { label: "Pedidos Ativos", val: "142", icon: ShoppingBag, color: "bg-blue-100 text-blue-600", trend: "+5%" }, { label: "Novos Clientes", val: "64", icon: User, color: "bg-purple-100 text-purple-600", trend: "+18%" }, { label: "Ticket Médio", val: "R$ 340", icon: Activity, color: "bg-orange-100 text-orange-600", trend: "-2%" }].map((metric, idx) => (<div key={idx} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow h-40 relative overflow-hidden group"><div className="absolute top-0 right-0 p-6 opacity-10 group-hover:scale-110 transition-transform"><metric.icon size={64} className="text-gray-900" /></div><div className="flex justify-between items-start"><div className={`w-12 h-12 rounded-xl flex items-center justify-center ${metric.color}`}><metric.icon size={24} /></div><span className={`text-xs font-bold px-2 py-1 rounded-full ${metric.trend.includes('+') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{metric.trend}</span></div><div><p className="text-3xl font-bold text-gray-900 mb-1">{metric.val}</p><p className="text-sm text-gray-500 font-medium">{metric.label}</p></div></div>))}
    </div>
    <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50"><h3 className="font-bold text-lg">Inventário ({products.length})</h3><button className="text-sm font-semibold text-emerald-600 hover:text-emerald-700">Ver Todos</button></div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="text-gray-400 text-xs uppercase tracking-wider"><tr><th className="px-6 py-4 font-bold">Item</th><th className="px-6 py-4 font-bold">Categoria</th><th className="px-6 py-4 font-bold">Preço</th><th className="px-6 py-4 font-bold text-right">Ações</th></tr></thead>
          <tbody className="divide-y divide-gray-50">{products.map((p) => (<tr key={p.id} className="hover:bg-gray-50 transition-colors group"><td className="px-6 py-4"><div className="flex items-center gap-4"><div className="w-10 h-10 rounded-lg bg-gray-100 overflow-hidden shrink-0"><img src={IMAGE_MAP[p.name] || p.image} className="w-full h-full object-cover" alt="" /></div><div><p className="font-bold text-gray-900 text-sm">{p.name}</p></div></div></td><td className="px-6 py-4"><span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-md text-xs font-bold uppercase">{p.category}</span></td><td className="px-6 py-4 font-medium text-sm text-gray-600">{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(p.price)}</td><td className="px-6 py-4 text-right"><div className="flex items-center justify-end gap-2"><button onClick={() => onEdit(p)} className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors" title="Editar"><Edit size={16} /></button><button onClick={() => onDelete(p.id)} className="p-2 text-gray-500 hover:text-rose-600 hover:bg-rose-50 rounded-full transition-colors" title="Excluir"><Trash2 size={16} /></button></div></td></tr>))}</tbody>
        </table>
      </div>
    </div>
  </div>
);

const ProductCard = ({ product, onAdd }) => {
  const displayImage = IMAGE_MAP[product.name] || product.image;
  return (
    <div className="group relative bg-white flex flex-col h-full">
      <div className="relative aspect-[4/5] rounded-3xl bg-gray-100 overflow-hidden mb-6 cursor-pointer"><img src={displayImage} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out" /><div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" /><button onClick={() => onAdd({...product, image: displayImage})} className="absolute bottom-4 right-4 bg-white text-black w-12 h-12 flex items-center justify-center rounded-full shadow-lg opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-black hover:text-white cursor-pointer hover:scale-110 active:scale-95 z-20" title="Adicionar ao Carrinho"><ShoppingBag size={20} /></button><span className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-gray-900 uppercase tracking-wide opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">{product.category}</span></div>
      <div className="space-y-3 mt-auto px-2"><div className="flex justify-between items-start"><h3 className="font-bold text-xl text-gray-900 leading-tight group-hover:text-emerald-600 transition-colors">{product.name}</h3><span className="flex items-center gap-1 text-xs font-bold bg-gray-100 px-2 py-1 rounded-md"><Star size={12} fill="currentColor" className="text-yellow-500" /> {product.rating}</span></div><p className="text-sm text-gray-500 line-clamp-2 leading-relaxed">{product.description}</p><div className="pt-2 flex items-center justify-between border-t border-gray-50 mt-4"><p className="text-2xl font-bold text-gray-900 tracking-tight">{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(product.price)}</p></div></div>
    </div>
  );
};

const CartDrawer = ({ isOpen, onClose, items, onRemove, onCheckout }) => {
  const total = items.reduce((sum, item) => sum + item.price, 0);
  const [isProcessing, setIsProcessing] = useState(false);
  const handleCheckoutClick = async () => { setIsProcessing(true); await new Promise(resolve => setTimeout(resolve, 2000)); setIsProcessing(false); onCheckout(); };
  return (
    <div className={`fixed inset-0 z-[60] ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}>
      <div className={`absolute inset-0 bg-black/20 backdrop-blur-[2px] transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`} onClick={onClose} />
      <div className={`absolute top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl transform transition-transform duration-500 cubic-bezier(0.16, 1, 0.3, 1) flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-white z-10"><h2 className="text-xl font-bold text-gray-900">Seu Carrinho ({items.length})</h2><button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors"><X size={20} /></button></div>
        <div className="flex-1 overflow-y-auto p-6 space-y-6">{items.length === 0 ? (<div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-50"><ShoppingBag size={48} strokeWidth={1} /><p>Seu carrinho está vazio.</p><button onClick={onClose} className="text-sm font-bold underline hover:text-emerald-600">Continuar comprando</button></div>) : (items.map((item, idx) => (<div key={`${item.id}-${idx}`} className="flex gap-4 animate-fade-in group relative"><div className="w-24 h-24 bg-gray-50 rounded-xl overflow-hidden shrink-0 border border-gray-100"><img src={item.image} className="w-full h-full object-cover" alt={item.name} /></div><div className="flex-1 flex flex-col justify-between py-1"><div><h4 className="font-bold text-gray-900 line-clamp-1">{item.name}</h4><p className="text-xs text-gray-500 uppercase tracking-wide">{item.category}</p></div><div className="flex justify-between items-end"><span className="font-bold text-lg">{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(item.price)}</span><button onClick={() => onRemove(idx)} className="text-xs text-rose-500 font-semibold hover:underline bg-rose-50 px-2 py-1 rounded-md">Remover</button></div></div></div>)))}</div>
        <div className="p-6 border-t border-gray-100 bg-gray-50"><div className="space-y-3 mb-6"><div className="flex justify-between text-gray-500"><span>Subtotal</span><span>{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(total)}</span></div><div className="flex justify-between items-center"><span className="font-bold text-gray-900">Total</span><span className="text-2xl font-black text-gray-900">{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(total)}</span></div></div><button onClick={handleCheckoutClick} disabled={items.length === 0 || isProcessing} className="w-full bg-black text-white py-4 rounded-xl font-bold hover:bg-gray-800 transition-all shadow-xl shadow-gray-200 active:scale-95 duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2">{isProcessing ? <><Loader2 size={20} className="animate-spin" /> Processando...</> : "Finalizar Compra"}</button><p className="text-center text-xs text-gray-400 mt-4 flex items-center justify-center gap-1"><ShieldCheck size={12} /> Checkout seguro via Stripe</p></div>
      </div>
    </div>
  );
};

// --- MAIN APP COMPONENT ---
export default function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  
  // Estado para os produtos locais (usado no modo Demo/GitHub Pages para não perder dados)
  const [localProducts, setLocalProducts] = useState(MOCK_PRODUCTS); 

  const [activeCategory, setActiveCategory] = useState("Todos");
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isDemoMode, setIsDemoMode] = useState(false);
  
  const [isAdmin, setIsAdmin] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  
  const [toasts, setToasts] = useState([]);

  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => { setToasts(prev => prev.filter(t => t.id !== id)); }, 3000);
  };
  const removeToast = (id) => { setToasts(prev => prev.filter(t => t.id !== id)); };

  const fetchProducts = async () => {
    setIsLoading(true);
    try {
      const url = activeCategory === "Todos" 
        ? 'http://127.0.0.1:5000/api/products'
        : `http://127.0.0.1:5000/api/products?category=${activeCategory}`;
      
      const response = await fetch(url);
      if (!response.ok) throw new Error('API Offline');
      const data = await response.json();
      setProducts(data);
      setIsDemoMode(false);
    } catch (err) {
      if (!isDemoMode && isLoading) console.warn("Backend não detectado. Ativando Modo Demo.");
      setIsDemoMode(true);
      const source = localProducts; 
      const filtered = activeCategory === "Todos" 
        ? source 
        : source.filter(p => p.category === activeCategory);
      setProducts(filtered);
      if (isLoading) addToast("Modo Demo: Backend Offline", "warning");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => { fetchProducts(); }, [activeCategory, localProducts]);

  const handleCRUD = async (action, payload) => {
    if (isDemoMode) {
      addToast("Ação local (Modo GitHub Pages)", "info");
      let updatedList = [...localProducts];
      if (action === 'create') {
         updatedList.push({ ...payload, id: Date.now() });
      } else if (action === 'update') {
         updatedList = updatedList.map(p => p.id === payload.id ? payload : p);
      } else if (action === 'delete') {
         updatedList = updatedList.filter(p => p.id !== payload);
      }
      setLocalProducts(updatedList);
      setIsProductModalOpen(false);
      return;
    }

    try {
      let url = 'http://127.0.0.1:5000/api/products';
      let options = { headers: { 'Content-Type': 'application/json' } };
      
      if (action === 'create') {
        options.method = 'POST';
        options.body = JSON.stringify(payload);
      } else if (action === 'update') {
        url += `/${payload.id}`;
        options.method = 'PUT';
        options.body = JSON.stringify(payload);
      } else if (action === 'delete') {
        url += `/${payload}`;
        options.method = 'DELETE';
      }

      const res = await fetch(url, options);
      if (res.ok) {
        addToast(action === 'delete' ? "Item removido" : "Salvo com sucesso!", "success");
        if (action !== 'delete') setIsProductModalOpen(false);
        fetchProducts();
      } else throw new Error();
    } catch {
      addToast("Erro de conexão", "error");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 selection:bg-emerald-500 selection:text-white relative">
      <div className="fixed top-0 right-0 p-4 z-[100] flex flex-col gap-2 pointer-events-none"><div className="pointer-events-auto flex flex-col gap-2">{toasts.map(toast => (<Toast key={toast.id} message={toast.message} type={toast.type} onClose={() => removeToast(toast.id)} />))}</div></div>
      
      <AdminLoginModal 
        isOpen={isLoginModalOpen} 
        onClose={() => setIsLoginModalOpen(false)} 
        onLogin={() => { 
            setIsAdmin(true); 
            setActiveCategory("Todos");
            addToast("Login realizado!", "success"); 
        }} 
      />
      
      <ProductModal isOpen={isProductModalOpen} onClose={() => setIsProductModalOpen(false)} productToEdit={editingProduct} onSave={(data) => handleCRUD(editingProduct ? 'update' : 'create', data)} />
      
      <Navbar cartCount={cart.length} onOpenCart={() => setIsCartOpen(true)} isAdmin={isAdmin} onAdminClick={() => setIsLoginModalOpen(true)} onLogout={() => { setIsAdmin(false); addToast("Logout realizado.", "info"); }} />
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} items={cart} onRemove={(idx) => setCart(cart.filter((_, i) => i !== idx))} onCheckout={() => { setCart([]); setIsCartOpen(false); addToast("Compra realizada!", "success"); }} />
      
      {isAdmin ? (
        <AdminDashboard products={products} isDemo={isDemoMode} onCreate={() => { setEditingProduct(null); setIsProductModalOpen(true); }} onEdit={(p) => { setEditingProduct(p); setIsProductModalOpen(true); }} onDelete={(id) => { if(window.confirm("Excluir?")) handleCRUD('delete', id); }} />
      ) : (
        <main>
          <section className="relative pt-32 pb-20 px-6 bg-white overflow-hidden"><div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-gray-50 to-transparent -z-10" /><div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center"><div className="space-y-8 animate-fade-in-up z-10"><h2 className="text-5xl md:text-7xl font-bold text-gray-900 leading-[1.05] tracking-tight">Som Puro.<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-gray-200">Silêncio Absoluto.</span></h2><p className="text-lg text-gray-500 max-w-md leading-relaxed">A nova geração do Lumina Noise Cancel define novos padrões de imersão.</p><div className="flex gap-4 pt-2"><button onClick={() => document.getElementById('shop').scrollIntoView({behavior: 'smooth'})} className="bg-black text-white px-8 py-4 rounded-full font-bold hover:bg-gray-800 transition-all hover:scale-105 flex items-center gap-2 shadow-xl shadow-gray-200">Comprar Agora <ArrowRight size={18} /></button></div></div><div className="relative group perspective-1000"><img src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=80" alt="Hero Product" className="rounded-[2.5rem] shadow-2xl w-full object-cover aspect-square hover:scale-[1.02] hover:-rotate-1 transition-transform duration-700 ease-out transform object-center" /></div></div></section>
          
          <section className="py-24 px-6 max-w-7xl mx-auto scroll-mt-24" id="shop">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"><div><h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Curadoria Nexus</h2><p className="text-gray-500 text-lg">Tecnologia selecionada para alta performance.</p></div><div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">{CATEGORIES.map(cat => (<button key={cat} onClick={() => setActiveCategory(cat)} className={`px-6 py-3 rounded-full text-sm font-bold transition-all whitespace-nowrap active:scale-95 duration-150 ${activeCategory === cat ? 'bg-black text-white shadow-xl shadow-gray-200' : 'bg-white text-gray-500 border border-gray-200 hover:border-gray-900 hover:text-black'}`}>{cat}</button>))}</div></div>
            {isLoading ? (<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">{[1, 2, 3].map(i => (<div key={i} className="h-96 bg-gray-100 rounded-3xl animate-pulse"></div>))}</div>) : (<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">{products.map(product => <ProductCard key={product.id} product={product} onAdd={(p) => { setCart([...cart, p]); setIsCartOpen(true); addToast("Adicionado!", "success"); }} />)}</div>)}
          </section>

          {/* NOVA SEÇÃO: LANÇAMENTOS (Visual Dark Premium) */}
          <section id="launch" className="py-24 px-6 bg-black text-white relative overflow-hidden">
             {/* Efeitos de Fundo */}
             <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-b from-gray-900 via-black to-black opacity-80 z-0" />
             <div className="absolute -top-40 -right-40 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl z-0" />
             
             <div className="max-w-7xl mx-auto relative z-10 grid md:grid-cols-2 gap-16 items-center">
                <div className="space-y-8">
                   <div>
                     <span className="text-emerald-500 font-bold tracking-widest uppercase text-xs mb-2 block animate-pulse">Em Breve</span>
                     <h2 className="text-5xl md:text-6xl font-bold leading-tight mb-4">O futuro do áudio <br/>está chegando.</h2>
                     <p className="text-gray-400 text-lg max-w-md leading-relaxed">
                        A série Titanium definirá um novo padrão de clareza e conforto. 
                        Seja o primeiro a experimentar a revolução.
                     </p>
                   </div>
                   
                   <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-2 rounded-2xl flex flex-col sm:flex-row gap-2 max-w-lg">
                      <input 
                        type="email" 
                        placeholder="Seu melhor e-mail" 
                        className="bg-transparent border-none text-white px-4 py-3 w-full focus:outline-none placeholder-gray-500" 
                      />
                      <button 
                        onClick={() => addToast("Obrigado! Você está na lista.", "success")}
                        className="bg-white text-black px-8 py-3 rounded-xl font-bold hover:bg-emerald-400 transition-colors whitespace-nowrap"
                      >
                        Entrar na Lista
                      </button>
                   </div>
                   <p className="text-xs text-gray-600 flex items-center gap-2">
                     <Lock size={12} /> Seus dados estão seguros conosco.
                   </p>
                </div>

                {/* Card "Misterioso" do Produto */}
                <div className="relative h-[500px] bg-gradient-to-tr from-gray-800 to-gray-900 rounded-[2.5rem] flex items-center justify-center border border-white/10 overflow-hidden group">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1629367494173-c78a56567877?auto=format&fit=crop&w=1000&q=80')] bg-cover bg-center opacity-40 group-hover:scale-105 transition-transform duration-1000 grayscale mix-blend-overlay"></div>
                    <div className="relative text-center z-10 p-8 backdrop-blur-sm bg-black/30 rounded-3xl border border-white/5">
                        <Lock size={48} className="mx-auto text-emerald-500 mb-6" />
                        <h3 className="text-2xl font-bold text-white mb-2">PROJECT TITAN</h3>
                        <p className="text-gray-400 font-mono text-sm tracking-widest uppercase">Confidencial</p>
                    </div>
                </div>
             </div>
          </section>

          {/* NOVA SEÇÃO: SUPORTE (Grid Limpo) */}
          <section id="support" className="py-24 px-6 bg-gray-50">
             <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16 max-w-2xl mx-auto">
                   <h2 className="text-4xl font-bold mb-4 text-gray-900">Como podemos ajudar?</h2>
                   <p className="text-gray-500 text-lg">
                      Nossa equipe especializada está pronta para resolver qualquer questão sobre sua experiência Nexus.
                   </p>
                </div>
                
                <div className="grid md:grid-cols-3 gap-8">
                    {/* Card 1 */}
                    <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                        <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                          <Package size={28}/>
                        </div>
                        <h3 className="font-bold text-xl mb-3 text-gray-900">Rastrear Pedido</h3>
                        <p className="text-gray-500 mb-6 leading-relaxed">
                           Acompanhe a entrega dos seus produtos em tempo real desde a saída do nosso centro.
                        </p>
                        <button className="text-blue-600 font-bold text-sm hover:underline flex items-center gap-1">
                          Acessar Rastreio <ChevronRight size={16}/>
                        </button>
                    </div>

                    {/* Card 2 */}
                    <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                        <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                          <ShieldCheck size={28}/>
                        </div>
                        <h3 className="font-bold text-xl mb-3 text-gray-900">Garantia e Trocas</h3>
                        <p className="text-gray-500 mb-6 leading-relaxed">
                           Política de devolução simplificada de 30 dias e garantia de 1 ano em todos os produtos.
                        </p>
                        <button className="text-emerald-600 font-bold text-sm hover:underline flex items-center gap-1">
                          Iniciar Processo <ChevronRight size={16}/>
                        </button>
                    </div>

                    {/* Card 3 */}
                    <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                        <div className="w-14 h-14 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                          <Mail size={28}/>
                        </div>
                        <h3 className="font-bold text-xl mb-3 text-gray-900">Fale Conosco</h3>
                        <p className="text-gray-500 mb-6 leading-relaxed">
                           Dúvidas técnicas ou comerciais? Nosso time responde em até 2 horas úteis.
                        </p>
                        <a href="mailto:ajuda@nexus.store" className="text-purple-600 font-bold text-sm hover:underline flex items-center gap-1">
                          ajuda@nexus.store <ChevronRight size={16}/>
                        </a>
                    </div>
                </div>
             </div>
          </section>
        </main>
      )}
      <footer className="bg-black border-t border-white/10 py-16 px-6 text-white"><div className="max-w-7xl mx-auto text-center md:text-left"><h2 className="text-2xl font-black mb-2">NEXUS.</h2><p className="text-gray-500 text-sm">© 2025 Nexus Tech Store.</p></div></footer>
    </div>
  );
}