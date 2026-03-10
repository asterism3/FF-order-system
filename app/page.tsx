'use client';

import { useState, useMemo } from 'react';
import { products, Product } from '@/data/products';
import { ShoppingCart, Plus, Minus, Trash2, Search, Leaf, Users, Settings2, X } from 'lucide-react';

type CartItem = Product & { quantity: number };

type Group = {
  id: string;
  name: string;
  people: number;
};

export default function ShoppingCartApp() {
  const [cart, setCart] = useState<Record<string, CartItem>>({});
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  
  const [groups, setGroups] = useState<Group[]>([
    { id: '1', name: 'General', people: 50 }
  ]);
  const [isGroupModalOpen, setIsGroupModalOpen] = useState(false);
  const [newGroupName, setNewGroupName] = useState('');
  const [newGroupPeople, setNewGroupPeople] = useState('');

  const [suggestedPerPerson, setSuggestedPerPerson] = useState<Record<string, number>>({});

  const totalPeople = groups.reduce((sum, g) => sum + g.people, 0);

  const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))];

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            p.sku.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev[product.sku];
      if (existing) {
        return { ...prev, [product.sku]: { ...existing, quantity: existing.quantity + 1 } };
      }
      return { ...prev, [product.sku]: { ...product, quantity: 1 } };
    });
  };

  const updateQuantity = (sku: string, delta: number) => {
    setCart(prev => {
      const existing = prev[sku];
      if (!existing) return prev;
      
      const newQuantity = existing.quantity + delta;
      if (newQuantity <= 0) {
        const newCart = { ...prev };
        delete newCart[sku];
        return newCart;
      }
      
      return { ...prev, [sku]: { ...existing, quantity: newQuantity } };
    });
  };

  const removeFromCart = (sku: string) => {
    setCart(prev => {
      const newCart = { ...prev };
      delete newCart[sku];
      return newCart;
    });
  };

  const getSuggestedPerPerson = (sku: string, packSize: string) => {
    if (!packSize.toLowerCase().includes('ct')) return null;
    return suggestedPerPerson[sku] !== undefined ? suggestedPerPerson[sku] : 1;
  };

  const handleSuggestedChange = (sku: string, value: string) => {
    const num = parseFloat(value);
    setSuggestedPerPerson(prev => ({
      ...prev,
      [sku]: isNaN(num) ? 0 : num
    }));
  };

  const getSuggestedText = (item: Product) => {
    const spp = getSuggestedPerPerson(item.sku, item.packSize);
    if (spp === null) return null;
    
    const match = item.packSize.match(/(\d+)\s*ct/i);
    if (!match) return null;
    
    const packCt = parseInt(match[1]);
    if (isNaN(packCt) || packCt === 0) return null;
    
    let totalPacks = 0;
    for (const group of groups) {
      const groupCtNeeded = group.people * spp;
      totalPacks += Math.ceil(groupCtNeeded / packCt);
    }
    
    return `Suggested: ${totalPacks}`;
  };

  const addGroup = () => {
    if (!newGroupName || !newGroupPeople) return;
    setGroups(prev => [
      ...prev, 
      { id: Date.now().toString(), name: newGroupName, people: parseInt(newGroupPeople) || 0 }
    ]);
    setNewGroupName('');
    setNewGroupPeople('');
  };

  const removeGroup = (id: string) => {
    setGroups(prev => prev.filter(g => g.id !== id));
  };

  const updateGroup = (id: string, field: 'name' | 'people', value: string | number) => {
    setGroups(prev => prev.map(g => g.id === id ? { ...g, [field]: value } : g));
  };

  const clearCart = () => {
    setCart({});
  };

  const exportToCSV = () => {
    const items = Object.values(cart);
    if (items.length === 0) return;
    
    const headers = ['SKU', 'Item', 'Farm', 'Method', 'Pack/Unit', 'Price', 'Quantity', 'Total'];
    const rows = items.map(item => [
      item.sku,
      `"${item.name.replace(/"/g, '""')}"`,
      `"${item.farm.replace(/"/g, '""')}"`,
      `"${item.method.replace(/"/g, '""')}"`,
      `"${item.packSize} / ${item.unit}"`,
      item.price.toFixed(2),
      item.quantity,
      (item.price * item.quantity).toFixed(2)
    ]);
    
    // Add delivery fee if applicable
    const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    if (total > 0 && total < 100) {
      rows.push(['', '"Delivery Fee"', '', '', '', '20.00', '1', '20.00']);
    }
    
    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.join(','))
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', 'farmer_foodshare_order.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const cartItems = Object.values(cart);
  const cartTotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Main Content - Product List */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-stone-200 px-6 py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2 text-emerald-700">
            <Leaf className="w-6 h-6" />
            <h1 className="text-xl font-semibold tracking-tight">Farmer Foodshare</h1>
          </div>
          
          <div className="flex-1 max-w-md mx-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
              <input 
                type="text" 
                placeholder="Search products or SKUs..." 
                className="w-full pl-10 pr-4 py-2 bg-stone-100 border-transparent rounded-full text-sm focus:bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <button 
            onClick={() => setIsGroupModalOpen(true)}
            className="flex items-center gap-3 bg-stone-50 px-4 py-2 rounded-lg border border-stone-200 hover:bg-stone-100 transition-colors text-left"
          >
            <Users className="w-5 h-5 text-stone-500" />
            <div className="flex flex-col">
              <label className="text-[10px] uppercase font-bold text-stone-500 tracking-wider cursor-pointer">Total People</label>
              <div className="text-sm font-semibold text-stone-900">
                {totalPeople} ({groups.length} group{groups.length !== 1 ? 's' : ''})
              </div>
            </div>
          </button>
        </header>

        {/* Categories */}
        <div className="bg-white px-6 py-3 border-b border-stone-200 shrink-0 overflow-x-auto">
          <div className="flex gap-2">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  selectedCategory === category 
                    ? 'bg-emerald-100 text-emerald-800' 
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Product Table */}
        <div className="flex-1 overflow-auto p-6 bg-stone-50">
          <div className="bg-white rounded-xl shadow-sm border border-stone-200 overflow-hidden">
            <table className="w-full text-left text-sm">
              <thead className="bg-stone-50 border-b border-stone-200 text-stone-500 font-medium">
                <tr>
                  <th className="px-4 py-3">Item</th>
                  <th className="px-4 py-3">Farm</th>
                  <th className="px-4 py-3">Pack / Unit</th>
                  <th className="px-4 py-3">Config (ct/person)</th>
                  <th className="px-4 py-3 text-right">Price</th>
                  <th className="px-4 py-3 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {filteredProducts.map((product) => {
                  const spp = getSuggestedPerPerson(product.sku, product.packSize);
                  return (
                    <tr key={product.sku} className="hover:bg-stone-50/50 transition-colors">
                      <td className="px-4 py-3">
                        <div className="font-medium text-stone-900">{product.name}</div>
                        <div className="text-xs text-stone-500 font-mono mt-0.5">SKU: {product.sku}</div>
                      </td>
                      <td className="px-4 py-3 text-stone-600">{product.farm}</td>
                      <td className="px-4 py-3 text-stone-600">
                        {product.packSize} <span className="text-stone-400">/</span> {product.unit}
                      </td>
                      <td className="px-4 py-3">
                        {spp !== null ? (
                          <div className="flex items-center gap-2">
                            <Settings2 className="w-4 h-4 text-stone-400" />
                            <input 
                              type="number"
                              min="0"
                              step="0.5"
                              value={spp}
                              onChange={(e) => handleSuggestedChange(product.sku, e.target.value)}
                              className="w-16 px-2 py-1 border border-stone-200 rounded text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                            />
                          </div>
                        ) : (
                          <span className="text-stone-300 pl-6">-</span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-right font-medium text-stone-900">
                        ${product.price.toFixed(2)}
                      </td>
                      <td className="px-4 py-3 text-center">
                        <button
                          onClick={() => addToCart(product)}
                          className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-emerald-50 text-emerald-600 hover:bg-emerald-100 hover:text-emerald-700 transition-colors"
                          title="Add to cart"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
                {filteredProducts.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-4 py-12 text-center text-stone-500">
                      No products found matching your criteria.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Sidebar - Shopping Cart */}
      <div className="w-full lg:w-96 bg-white border-l border-stone-200 flex flex-col h-screen shrink-0 shadow-xl lg:shadow-none z-10">
        <div className="p-6 border-b border-stone-200 flex items-center justify-between bg-stone-50/50">
          <div className="flex items-center gap-2">
            <ShoppingCart className="w-5 h-5 text-stone-700" />
            <h2 className="text-lg font-semibold text-stone-900">Current Order</h2>
          </div>
          <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2.5 py-1 rounded-full">
            {cartItemCount} items
          </span>
        </div>

        <div className="flex-1 overflow-auto p-6">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-stone-400 space-y-4">
              <ShoppingCart className="w-12 h-12 opacity-20" />
              <p>Your cart is empty</p>
            </div>
          ) : (
            <div className="space-y-4">
              {cartItems.map((item) => {
                const suggestedText = getSuggestedText(item);
                return (
                  <div key={item.sku} className="flex gap-4 p-4 bg-stone-50 rounded-xl border border-stone-100">
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-stone-900 text-sm truncate" title={item.name}>
                        {item.name}
                      </h4>
                      <div className="text-xs text-stone-500 mt-1">
                        ${item.price.toFixed(2)} / {item.unit}
                      </div>
                      
                      {suggestedText && (
                        <div className="text-xs font-medium text-emerald-600 mt-1.5 bg-emerald-50 border border-emerald-100 inline-block px-2 py-0.5 rounded">
                          {suggestedText}
                        </div>
                      )}
                      
                      <div className="flex items-center gap-3 mt-3">
                        <div className="flex items-center bg-white border border-stone-200 rounded-lg overflow-hidden shadow-sm">
                          <button 
                            onClick={() => updateQuantity(item.sku, -1)}
                            className="w-8 h-8 flex items-center justify-center text-stone-500 hover:bg-stone-50 hover:text-stone-900 transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-8 text-center text-sm font-medium text-stone-900">
                            {item.quantity}
                          </span>
                          <button 
                            onClick={() => updateQuantity(item.sku, 1)}
                            className="w-8 h-8 flex items-center justify-center text-stone-500 hover:bg-stone-50 hover:text-stone-900 transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <button 
                          onClick={() => removeFromCart(item.sku)}
                          className="p-2 text-stone-400 hover:text-red-500 transition-colors"
                          title="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <div className="text-right font-medium text-stone-900 text-sm">
                      ${(item.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="p-6 bg-stone-50 border-t border-stone-200">
          <div className="space-y-3 mb-6">
            <div className="flex justify-between text-sm text-stone-600">
              <span>Subtotal</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            {cartTotal > 0 && cartTotal < 100 && (
              <div className="flex justify-between text-sm text-amber-600">
                <span>Delivery Fee (Orders &lt; $100)</span>
                <span>$20.00</span>
              </div>
            )}
            <div className="flex justify-between text-lg font-semibold text-stone-900 pt-3 border-t border-stone-200">
              <span>Total</span>
              <span>${(cartTotal + (cartTotal > 0 && cartTotal < 100 ? 20 : 0)).toFixed(2)}</span>
            </div>
          </div>
          
          {groups.length > 0 && cartItemCount > 0 && (
            <div className="mb-6 pt-4 border-t border-stone-200">
              <h4 className="text-[10px] font-bold uppercase text-stone-500 mb-3 tracking-wider">Group Breakdown</h4>
              <div className="space-y-2">
                {groups.map(g => {
                  let gItems = 0;
                  let gCost = 0;
                  
                  for (const item of cartItems) {
                    const spp = getSuggestedPerPerson(item.sku, item.packSize);
                    let groupShare = 0;
                    let allocated = false;
                    
                    if (spp !== null) {
                      const match = item.packSize.match(/(\d+)\s*ct/i);
                      if (match) {
                        const packCt = parseInt(match[1]);
                        if (!isNaN(packCt) && packCt > 0) {
                          const groupSuggested = Math.ceil((g.people * spp) / packCt);
                          let totalSuggested = 0;
                          for (const group of groups) {
                            totalSuggested += Math.ceil((group.people * spp) / packCt);
                          }
                          
                          if (totalSuggested > 0) {
                            groupShare = (groupSuggested / totalSuggested) * item.quantity;
                            allocated = true;
                          }
                        }
                      }
                    }
                    
                    if (!allocated && totalPeople > 0) {
                       groupShare = (g.people / totalPeople) * item.quantity;
                    }
                    
                    gItems += groupShare;
                    gCost += groupShare * item.price;
                  }
                  
                  if (gItems === 0) return null;
                  return (
                    <div key={g.id} className="flex justify-between text-sm text-stone-600">
                      <span className="truncate pr-2 font-medium">{g.name}</span>
                      <span className="whitespace-nowrap">
                        {gItems.toFixed(1).replace(/\.0$/, '')} items, ${gCost.toFixed(2)}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
          
          <button 
            className="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-xl shadow-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            disabled={cartItems.length === 0}
          >
            Checkout
          </button>
          
          {cartTotal > 0 && cartTotal < 100 && (
            <p className="text-xs text-center text-stone-500 mt-4">
              Add ${(100 - cartTotal).toFixed(2)} more to avoid the delivery fee.
            </p>
          )}
        </div>
      </div>

      {/* Group Management Modal */}
      {isGroupModalOpen && (
        <div className="fixed inset-0 bg-stone-900/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md flex flex-col max-h-[90vh] overflow-hidden">
            <div className="p-5 border-b border-stone-100 flex justify-between items-center bg-stone-50/50">
              <h2 className="text-lg font-semibold text-stone-900">Manage Groups</h2>
              <button onClick={() => setIsGroupModalOpen(false)} className="text-stone-400 hover:text-stone-600 p-1 rounded-full hover:bg-stone-100 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto flex-1">
              <div className="space-y-3 mb-6">
                {groups.map(g => (
                  <div key={g.id} className="flex items-center gap-3">
                    <input 
                      type="text" 
                      value={g.name}
                      onChange={(e) => updateGroup(g.id, 'name', e.target.value)}
                      className="flex-1 px-3 py-2 border border-stone-200 rounded-lg text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                      placeholder="Group name"
                    />
                    <input 
                      type="number" 
                      min="0"
                      value={g.people || ''}
                      onChange={(e) => updateGroup(g.id, 'people', parseInt(e.target.value) || 0)}
                      className="w-24 px-3 py-2 border border-stone-200 rounded-lg text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                      placeholder="People"
                    />
                    <button onClick={() => removeGroup(g.id)} className="p-2 text-stone-400 hover:text-red-500 transition-colors rounded-lg hover:bg-red-50">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
                {groups.length === 0 && (
                  <p className="text-sm text-stone-500 text-center py-4">No groups added yet.</p>
                )}
              </div>

              <div className="flex items-center gap-3 pt-5 border-t border-stone-100">
                <input 
                  type="text" 
                  value={newGroupName}
                  onChange={(e) => setNewGroupName(e.target.value)}
                  className="flex-1 px-3 py-2 border border-stone-200 rounded-lg text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                  placeholder="New group (e.g. Molina)"
                  onKeyDown={(e) => e.key === 'Enter' && addGroup()}
                />
                <input 
                  type="number" 
                  min="0"
                  value={newGroupPeople}
                  onChange={(e) => setNewGroupPeople(e.target.value)}
                  className="w-24 px-3 py-2 border border-stone-200 rounded-lg text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                  placeholder="Count"
                  onKeyDown={(e) => e.key === 'Enter' && addGroup()}
                />
                <button 
                  onClick={addGroup}
                  disabled={!newGroupName || !newGroupPeople}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Add
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

