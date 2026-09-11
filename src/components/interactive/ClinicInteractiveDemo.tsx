import React, { useState } from 'react';
import { Search, Plus, Minus, Trash2, ShoppingBag, ArrowRightLeft, CheckCircle2, AlertTriangle, Clock, RefreshCw, Layers } from 'lucide-react';

interface MedicineItem {
  id: string;
  sku: string;
  name: string;
  dosage: string;
  category: string;
  price: number;
  stock: number;
  expiry: string;
  expiryWarning?: boolean;
}

interface CartItem {
  medicine: MedicineItem;
  quantity: number;
}

interface StockLog {
  id: string;
  timestamp: string;
  item: string;
  change: string;
  newStock: number;
  reason: string;
}

const INITIAL_MEDICINES: MedicineItem[] = [
  { id: '1', sku: 'MED-101', name: 'Amoxicillin Trihydrate', dosage: '500mg Cap', category: 'Antibiotic', price: 18.50, stock: 84, expiry: 'Nov 2026' },
  { id: '2', sku: 'MED-102', name: 'Paracetamol', dosage: '500mg Tab', category: 'Analgesic', price: 6.00, stock: 142, expiry: 'Dec 2027' },
  { id: '3', sku: 'MED-103', name: 'Mefenamic Acid', dosage: '500mg Cap', category: 'NSAID', price: 14.00, stock: 24, expiry: 'Oct 2026' },
  { id: '4', sku: 'MED-104', name: 'Cetirizine HCl', dosage: '10mg Tab', category: 'Antihistamine', price: 12.00, stock: 12, expiry: 'May 2026', expiryWarning: true },
  { id: '5', sku: 'MED-105', name: 'Salbutamol Sulfate', dosage: '2mg/5mL Syrup', category: 'Bronchodilator', price: 95.00, stock: 19, expiry: 'Aug 2026' },
  { id: '6', sku: 'MED-106', name: 'Omeprazole', dosage: '20mg Cap', category: 'Antacid', price: 28.00, stock: 55, expiry: 'Jan 2027' },
];

export const ClinicInteractiveDemo: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'pos' | 'inventory'>('pos');
  const [medicines, setMedicines] = useState<MedicineItem[]>(INITIAL_MEDICINES);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [logs, setLogs] = useState<StockLog[]>([
    { id: 'log-1', timestamp: '10:14 AM', item: 'Paracetamol 500mg', change: '-3 units', newStock: 142, reason: 'POS Sale #TRX-9481' },
    { id: 'log-2', timestamp: '09:42 AM', item: 'Amoxicillin 500mg', change: '+50 units', newStock: 84, reason: 'Batch Intake B-992' },
  ]);
  const [transactionSuccess, setTransactionSuccess] = useState<string | null>(null);

  const filteredMedicines = medicines.filter(m =>
    m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const addToCart = (med: MedicineItem) => {
    if (med.stock <= 0) return;
    setCart(prev => {
      const existing = prev.find(item => item.medicine.id === med.id);
      if (existing) {
        if (existing.quantity >= med.stock) return prev;
        return prev.map(item =>
          item.medicine.id === med.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { medicine: med, quantity: 1 }];
    });
    setTransactionSuccess(null);
  };

  const updateQuantity = (medId: string, delta: number) => {
    setCart(prev =>
      prev
        .map(item => {
          if (item.medicine.id === medId) {
            const newQty = item.quantity + delta;
            if (newQty > item.medicine.stock) return item;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const removeFromCart = (medId: string) => {
    setCart(prev => prev.filter(item => item.medicine.id !== medId));
  };

  const totalAmount = cart.reduce((acc, curr) => acc + curr.medicine.price * curr.quantity, 0);

  const handleCheckout = () => {
    if (cart.length === 0) return;

    const trxId = `TRX-${Math.floor(1000 + Math.random() * 9000)}`;
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    // Decrement inventory in real-time
    const newLogs: StockLog[] = [];
    setMedicines(prevMeds =>
      prevMeds.map(med => {
        const cartEntry = cart.find(c => c.medicine.id === med.id);
        if (cartEntry) {
          const updatedStock = med.stock - cartEntry.quantity;
          newLogs.push({
            id: `log-${Date.now()}-${med.id}`,
            timestamp: now,
            item: `${med.name} (${med.dosage})`,
            change: `-${cartEntry.quantity} units`,
            newStock: updatedStock,
            reason: `POS Sale #${trxId}`
          });
          return { ...med, stock: updatedStock };
        }
        return med;
      })
    );

    setLogs(prev => [...newLogs, ...prev].slice(0, 8));
    setTransactionSuccess(`Receipt #${trxId} processed: ₱${totalAmount.toFixed(2)}. Inventory decremented in real-time.`);
    setCart([]);
  };

  const resetDemo = () => {
    setMedicines(INITIAL_MEDICINES);
    setCart([]);
    setSearchQuery('');
    setTransactionSuccess(null);
  };

  return (
    <div className="w-full bg-[#111111] border border-[#262626] rounded-xl overflow-hidden font-sans shadow-2xl">
      {/* Top Header / View Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between px-4 sm:px-6 py-3.5 border-b border-[#222222] bg-[#161616] gap-3">
        <div className="flex items-center gap-3">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono uppercase tracking-wider text-neutral-400">Interactive UX Prototype</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#262626] text-neutral-300 font-mono">Simulated</span>
            </div>
            <p className="text-sm font-medium text-white">Unified Clinic Inventory & POS System</p>
          </div>
        </div>

        {/* View mode toggle - Demonstrating the core case study decision: "Dedicated control for switching between Inventory and POS" */}
        <div className="flex items-center gap-2">
          <div className="flex bg-[#0d0d0d] p-0.5 rounded-lg border border-[#282828]">
            <button
              id="clinic-pos-tab"
              onClick={() => setActiveTab('pos')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors flex items-center gap-1.5 ${
                activeTab === 'pos'
                  ? 'bg-neutral-200 text-neutral-900 font-semibold shadow-sm'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>POS Terminal</span>
            </button>
            <button
              id="clinic-inventory-tab"
              onClick={() => setActiveTab('inventory')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors flex items-center gap-1.5 ${
                activeTab === 'inventory'
                  ? 'bg-neutral-200 text-neutral-900 font-semibold shadow-sm'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Inventory Logs</span>
            </button>
          </div>

          <button
            onClick={resetDemo}
            title="Reset simulation data"
            className="p-1.5 rounded-lg border border-[#282828] text-neutral-400 hover:text-white hover:border-neutral-500 transition-colors text-xs flex items-center gap-1"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      {activeTab === 'pos' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
          {/* Left: Product Selection & Search (8 cols) */}
          <div className="lg:col-span-8 p-4 sm:p-6 border-b lg:border-b-0 lg:border-r border-[#222222]">
            <div className="flex items-center justify-between mb-4">
              <div className="relative w-full max-w-sm">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
                <input
                  type="text"
                  placeholder="Search medicine, SKU, or category..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full bg-[#161616] border border-[#262626] rounded-lg pl-9 pr-3 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-neutral-400 transition-colors"
                />
              </div>
              <span className="text-xs font-mono text-neutral-400 hidden sm:block">
                {filteredMedicines.length} in catalog
              </span>
            </div>

            {/* Notification alert on success */}
            {transactionSuccess && (
              <div className="mb-4 p-3 rounded-lg bg-emerald-950/40 border border-emerald-800/60 text-emerald-300 text-xs flex items-start gap-2 animate-fadeIn">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium">{transactionSuccess}</p>
                  <p className="text-[11px] text-emerald-400/80 mt-0.5">
                    Click "Inventory Logs" above to inspect the automated stock movement audit trail.
                  </p>
                </div>
              </div>
            )}

            {/* Medicine Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[380px] overflow-y-auto pr-1">
              {filteredMedicines.map(med => {
                const isOutOfStock = med.stock <= 0;
                return (
                  <div
                    key={med.id}
                    className={`p-3.5 rounded-lg border transition-all text-left flex flex-col justify-between ${
                      isOutOfStock
                        ? 'bg-[#141414]/60 border-[#222222] opacity-50'
                        : 'bg-[#171717] border-[#262626] hover:border-neutral-500/50'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between text-[10px] font-mono text-neutral-400 mb-1">
                        <span>{med.sku}</span>
                        <span className="px-1.5 py-0.5 rounded bg-[#222] text-neutral-300">{med.category}</span>
                      </div>
                      <h4 className="text-sm font-medium text-white line-clamp-1">{med.name}</h4>
                      <p className="text-xs text-neutral-400 mb-2">{med.dosage}</p>
                    </div>

                    <div className="pt-2 border-t border-[#242424] flex items-center justify-between mt-1">
                      <div>
                        <div className="text-sm font-semibold text-white">₱{med.price.toFixed(2)}</div>
                        <div className="text-[10px] font-mono text-neutral-400 flex items-center gap-1">
                          {med.expiryWarning && <AlertTriangle className="w-3 h-3 text-amber-400 inline" />}
                          <span>Stock: {med.stock}</span>
                        </div>
                      </div>

                      <button
                        onClick={() => addToCart(med)}
                        disabled={isOutOfStock}
                        className={`px-3 py-1.5 rounded-md text-xs font-medium flex items-center gap-1 transition-colors ${
                          isOutOfStock
                            ? 'bg-[#222] text-neutral-500 cursor-not-allowed'
                            : 'bg-white text-black hover:bg-neutral-200'
                        }`}
                      >
                        <Plus className="w-3 h-3" />
                        <span>Add</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Active POS Cart (4 cols) */}
          <div className="lg:col-span-4 p-4 sm:p-5 bg-[#141414] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-[#242424] mb-3">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-4 h-4 text-neutral-400" />
                  <span className="text-xs font-mono uppercase tracking-wider text-neutral-300">Active Order</span>
                </div>
                <span className="text-xs font-mono text-neutral-400">
                  {cart.reduce((a, c) => a + c.quantity, 0)} items
                </span>
              </div>

              {cart.length === 0 ? (
                <div className="py-12 text-center text-neutral-500 text-xs">
                  <p>Cart is empty</p>
                  <p className="text-[11px] mt-1 text-neutral-600">Select items from the catalog</p>
                </div>
              ) : (
                <div className="space-y-2.5 max-h-[240px] overflow-y-auto pr-1">
                  {cart.map(item => (
                    <div key={item.medicine.id} className="p-2.5 rounded-lg bg-[#1a1a1a] border border-[#282828] flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-white truncate">{item.medicine.name}</p>
                        <p className="text-[11px] text-neutral-400 font-mono">₱{item.medicine.price.toFixed(2)} ea</p>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          onClick={() => updateQuantity(item.medicine.id, -1)}
                          className="w-6 h-6 rounded bg-[#252525] hover:bg-[#333] text-white flex items-center justify-center text-xs"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-mono w-5 text-center text-white">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.medicine.id, 1)}
                          disabled={item.quantity >= item.medicine.stock}
                          className="w-6 h-6 rounded bg-[#252525] hover:bg-[#333] text-white flex items-center justify-center text-xs disabled:opacity-30"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                        <button
                          onClick={() => removeFromCart(item.medicine.id)}
                          className="w-6 h-6 rounded text-neutral-500 hover:text-red-400 flex items-center justify-center text-xs ml-1"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Cart Billing Summary & Checkout */}
            <div className="pt-4 border-t border-[#242424] mt-4">
              <div className="space-y-1.5 text-xs text-neutral-400 mb-3 font-mono">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>₱{totalAmount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Uniform Markup Policy</span>
                  <span className="text-neutral-300">Applied (Standard)</span>
                </div>
                <div className="flex justify-between text-sm font-semibold text-white pt-2 border-t border-[#262626]">
                  <span>Total Amount</span>
                  <span>₱{totalAmount.toFixed(2)}</span>
                </div>
              </div>

              <button
                id="clinic-checkout-button"
                onClick={handleCheckout}
                disabled={cart.length === 0}
                className="w-full py-2.5 rounded-lg bg-neutral-100 hover:bg-white text-neutral-900 font-semibold text-xs tracking-wide uppercase transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <span>Process Billing & Deduct Stock</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* Inventory Logs View - Illustrates Eve's design: "Stock Movement Logs & Uniform Pricing" */
        <div className="p-4 sm:p-6 space-y-6">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div>
                <h4 className="text-sm font-medium text-white">Real-Time Stock Movement Audit Trail</h4>
                <p className="text-xs text-neutral-400">
                  Every inventory change is recorded with what changed, when, and which transaction caused it.
                </p>
              </div>
              <button
                onClick={() => setActiveTab('pos')}
                className="text-xs text-neutral-300 hover:text-white flex items-center gap-1 font-mono border border-[#2a2a2a] px-2.5 py-1 rounded bg-[#181818]"
              >
                <span>Switch to POS</span>
                <ArrowRightLeft className="w-3 h-3" />
              </button>
            </div>

            {/* Log table */}
            <div className="rounded-lg border border-[#262626] overflow-hidden bg-[#161616]">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#1c1c1c] text-neutral-400 font-mono uppercase text-[10px] border-b border-[#282828]">
                  <tr>
                    <th className="p-3">Time</th>
                    <th className="p-3">Item Description</th>
                    <th className="p-3">Delta</th>
                    <th className="p-3">Stock Level</th>
                    <th className="p-3">Reason / Ref</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#222222] font-mono text-neutral-300">
                  {logs.map(log => (
                    <tr key={log.id} className="hover:bg-[#1a1a1a]">
                      <td className="p-3 text-neutral-400 flex items-center gap-1.5">
                        <Clock className="w-3 h-3" />
                        <span>{log.timestamp}</span>
                      </td>
                      <td className="p-3 text-white font-sans">{log.item}</td>
                      <td className={`p-3 font-semibold ${log.change.startsWith('-') ? 'text-amber-400' : 'text-emerald-400'}`}>
                        {log.change}
                      </td>
                      <td className="p-3">{log.newStock} units</td>
                      <td className="p-3 text-neutral-400">{log.reason}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Current Master Inventory Table */}
          <div>
            <h4 className="text-sm font-medium text-white mb-2">Current Centralized Inventory Status</h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
              {medicines.map(m => (
                <div key={m.id} className="p-2.5 rounded-lg bg-[#161616] border border-[#262626]">
                  <p className="text-[10px] font-mono text-neutral-400 truncate">{m.sku}</p>
                  <p className="text-xs font-medium text-white truncate">{m.name}</p>
                  <div className="flex items-center justify-between mt-1 text-[11px] font-mono">
                    <span className="text-neutral-400">Stock</span>
                    <span className={`font-semibold ${m.stock < 20 ? 'text-amber-400' : 'text-emerald-400'}`}>{m.stock}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
