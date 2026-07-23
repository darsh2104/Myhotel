import React, { useState, useMemo } from 'react';
import confetti from 'canvas-confetti';
import { MENU_ITEMS as INITIAL_MENU_ITEMS } from './data/menu';
import { INITIAL_TABLES } from './data/tables';
import { MenuItem, CartItem, Order, ViewMode, Category, FoodSection, TableInfo, TableStatus } from './types';
import { Header } from './components/Header';
import { CategoryFilter } from './components/CategoryFilter';
import { MenuCard } from './components/MenuCard';
import { CartDrawer } from './components/CartDrawer';
import { ReceiptModal } from './components/ReceiptModal';
import { OrderHistoryModal } from './components/OrderHistoryModal';
import { ItemCustomizerModal } from './components/ItemCustomizerModal';
import { TableManagementView } from './components/TableManagementView';
import { AdminPortal } from './components/AdminPortal';
import { Sparkles, Utensils, ShieldCheck, Award } from 'lucide-react';

export default function App() {
  const [viewMode, setViewMode] = useState<ViewMode>('pos');

  // Menu items state (allows admin to change stock / price)
  const [menuItems, setMenuItems] = useState<MenuItem[]>(INITIAL_MENU_ITEMS);

  // Menu Filter state
  const [activeSection, setActiveSection] = useState<FoodSection>('All');
  const [activeCategory, setActiveCategory] = useState<Category | 'ALL'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'recommended' | 'price-asc' | 'price-desc'>('recommended');

  // Tables state
  const [tables, setTables] = useState<TableInfo[]>(INITIAL_TABLES);

  // Admin state
  const [adminUsername, setAdminUsername] = useState('svpadmin');
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(true);

  // Order & Cart state
  const [cart, setCart] = useState<CartItem[]>([]);
  const [customerName, setCustomerName] = useState('Rahul');
  const [tableNumber, setTableNumber] = useState('Table 01');
  const [orderType, setOrderType] = useState<'Dine-In' | 'Takeaway'>('Dine-In');

  // Modal & Drawer visibility
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [currentReceiptOrder, setCurrentReceiptOrder] = useState<Order | null>(null);
  const [isReceiptOpen, setIsReceiptOpen] = useState(false);
  const [customizingItem, setCustomizingItem] = useState<MenuItem | null>(null);

  // Order history session
  const [orderHistory, setOrderHistory] = useState<Order[]>([]);

  // Count items for badge tags
  const vegCount = useMemo(() => menuItems.filter((i) => i.category === 'VEG').length, [menuItems]);
  const nonVegCount = useMemo(() => menuItems.filter((i) => i.category === 'NON-VEG').length, [menuItems]);

  // Occupied tables count
  const occupiedTablesCount = useMemo(() => tables.filter((t) => t.status === 'Occupied').length, [tables]);

  // Filtered and Sorted menu items
  const filteredMenuItems = useMemo(() => {
    return menuItems.filter((item) => {
      if (activeSection !== 'All' && item.foodSection !== activeSection) return false;
      if (activeCategory !== 'ALL' && item.category !== activeCategory) return false;
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesName = item.name.toLowerCase().includes(query);
        const matchesCategory = item.category.toLowerCase().includes(query);
        const matchesSub = item.subCategory.toLowerCase().includes(query);
        const matchesSection = item.foodSection.toLowerCase().includes(query);
        const matchesDesc = item.description.toLowerCase().includes(query);
        return matchesName || matchesCategory || matchesSub || matchesSection || matchesDesc;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      return 0;
    });
  }, [menuItems, activeSection, activeCategory, searchQuery, sortBy]);

  // Table Management Handlers
  const handleUpdateTableStatus = (tableId: string, status: TableStatus, custName?: string) => {
    setTables((prev) =>
      prev.map((tbl) =>
        tbl.id === tableId
          ? {
              ...tbl,
              status,
              customerName: status === 'Free' ? undefined : custName || tbl.customerName || 'Guest',
              activeOrderId: status === 'Free' ? undefined : tbl.activeOrderId,
              totalAmount: status === 'Free' ? 0 : tbl.totalAmount,
              itemsCount: status === 'Free' ? 0 : tbl.itemsCount,
            }
          : tbl
      )
    );
  };

  const handleClearTable = (tableId: string) => {
    handleUpdateTableStatus(tableId, 'Free');
  };

  const handleSelectTableForOrder = (tbl: TableInfo) => {
    setTableNumber(tbl.number);
    setOrderType('Dine-In');
    if (tbl.customerName) setCustomerName(tbl.customerName);
    setViewMode('pos');
    setIsCartOpen(true);
  };

  // Dish Management Handlers (Admin)
  const handleToggleDishAvailability = (dishId: string) => {
    setMenuItems((prev) =>
      prev.map((item) =>
        item.id === dishId ? { ...item, isAvailable: item.isAvailable === false ? true : false } : item
      )
    );
  };

  const handleUpdateDishPrice = (dishId: string, newPrice: number) => {
    setMenuItems((prev) =>
      prev.map((item) => (item.id === dishId ? { ...item, price: newPrice } : item))
    );
  };

  // Cart operations
  const handleAddToCart = (item: MenuItem, qty = 1, notes?: string) => {
    setCart((prevCart) => {
      const existing = prevCart.find((c) => c.menuItem.id === item.id);
      if (existing) {
        return prevCart.map((c) =>
          c.menuItem.id === item.id ? { ...c, quantity: c.quantity + qty } : c
        );
      }
      return [...prevCart, { menuItem: item, quantity: qty, notes }];
    });
  };

  const handleUpdateQuantity = (itemId: string, change: number) => {
    setCart((prevCart) => {
      return prevCart
        .map((c) => {
          if (c.menuItem.id === itemId) {
            const newQty = c.quantity + change;
            return newQty > 0 ? { ...c, quantity: newQty } : null;
          }
          return c;
        })
        .filter(Boolean) as CartItem[];
    });
  };

  const handleRemoveItem = (itemId: string) => {
    setCart((prevCart) => prevCart.filter((c) => c.menuItem.id !== itemId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Place order & update table status & generate receipt
  const handlePlaceOrder = (notes?: string) => {
    if (cart.length === 0) return;

    const totalAmt = cart.reduce(
      (sum, item) => sum + item.menuItem.price * item.quantity,
      0
    );

    const now = new Date();
    const formattedDate = `${now.toLocaleDateString()} ${now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
    const newOrderId = `SVP-${Math.floor(1000 + Math.random() * 9000)}`;

    const newOrder: Order = {
      id: newOrderId,
      items: [...cart],
      customerName: customerName || 'Guest',
      orderType,
      tableNumber: orderType === 'Dine-In' ? tableNumber : undefined,
      totalAmount: totalAmt,
      timestamp: formattedDate,
      status: 'Preparing',
    };

    // Update order history
    setOrderHistory((prev) => [newOrder, ...prev]);

    // If Dine-In, update corresponding table status to Occupied with active order details
    if (orderType === 'Dine-In' && tableNumber) {
      setTables((prev) =>
        prev.map((tbl) =>
          tbl.number.toLowerCase().includes(tableNumber.toLowerCase()) ||
          tableNumber.toLowerCase().includes(tbl.number.toLowerCase())
            ? {
                ...tbl,
                status: 'Occupied',
                customerName: customerName || 'Guest',
                activeOrderId: newOrderId,
                totalAmount: (tbl.totalAmount || 0) + totalAmt,
                itemsCount: (tbl.itemsCount || 0) + cart.reduce((s, i) => s + i.quantity, 0),
                occupiedSince: 'Just now',
              }
            : tbl
        )
      );
    }

    setCurrentReceiptOrder(newOrder);
    setIsCartOpen(false);
    setIsReceiptOpen(true);
    setCart([]);

    // Celebrate with confetti
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#D97706', '#2C1A11', '#F5EBE1', '#FBBF24'],
    });
  };

  const handleUpdateOrderStatus = (orderId: string, status: 'Preparing' | 'Served' | 'Completed' | 'Cancelled') => {
    setOrderHistory((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
  };

  const handleReorder = (order: Order) => {
    order.items.forEach((item) => {
      handleAddToCart(item.menuItem, item.quantity);
    });
    setIsCartOpen(true);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#F8F4EE] text-[#2C1A11] flex flex-col font-sans selection:bg-[#D97706] selection:text-white">
      
      {/* Header Navbar */}
      <Header
        viewMode={viewMode}
        setViewMode={setViewMode}
        cartCount={cartCount}
        openCart={() => setIsCartOpen(true)}
        tableNumber={tableNumber}
        setTableNumber={setTableNumber}
        orderType={orderType}
        setOrderType={setOrderType}
        customerName={customerName}
        setCustomerName={setCustomerName}
        occupiedTablesCount={occupiedTablesCount}
        totalTablesCount={tables.length}
        adminUsername={adminUsername}
        isAdminLoggedIn={isAdminLoggedIn}
      />

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        {/* POS Visual Menu View Mode */}
        {viewMode === 'pos' && (
          <div className="space-y-6">
            
            {/* Restaurant Hero Banner */}
            <div className="bg-gradient-to-r from-[#2C1A11] via-[#3A2419] to-[#2C1A11] p-6 sm:p-8 rounded-3xl text-[#FFFBEB] shadow-xl border border-[#4A3022] relative overflow-hidden">
              <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-[radial-gradient(circle_at_right,_var(--tw-gradient-stops))] from-[#D97706]/20 via-transparent to-transparent pointer-events-none" />

              <div className="relative z-10 max-w-2xl space-y-2">
                <div className="inline-flex items-center space-x-2 bg-[#D97706]/20 border border-[#D97706]/40 text-[#FBBF24] px-3 py-1 rounded-full text-xs font-bold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>SVP HOTEL - Greetings & Fine Dining</span>
                </div>

                <h1 className="text-2xl sm:text-4xl font-black tracking-tight font-serif text-[#FFFBEB]">
                  Authentic Starters, Biryani, Rice & Curries
                </h1>

                <p className="text-xs sm:text-sm text-[#D4B89A] leading-relaxed">
                  Browse our multi-section menu featuring Starters, Biryani Specials, Wok-Tossed Rice & Noodles, Curries, Naan, and Beverages. Select items for table delivery or takeaway.
                </p>

                <div className="flex flex-wrap gap-4 pt-2 text-xs font-semibold text-[#FEF3C7]">
                  <span className="flex items-center gap-1">
                    <ShieldCheck className="w-4 h-4 text-[#D97706]" /> 100% Fresh Ingredients
                  </span>
                  <span className="flex items-center gap-1">
                    <Award className="w-4 h-4 text-[#D97706]" /> High Flame Wok & Clay Oven
                  </span>
                </div>
              </div>
            </div>

            {/* Category Filters, Search & Subcategories */}
            <CategoryFilter
              activeSection={activeSection}
              setActiveSection={setActiveSection}
              activeCategory={activeCategory}
              setActiveCategory={setActiveCategory}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              sortBy={sortBy}
              setSortBy={setSortBy}
              vegCount={vegCount}
              nonVegCount={nonVegCount}
              totalItemsCount={menuItems.length}
            />

            {/* Menu Items Grid */}
            {filteredMenuItems.length === 0 ? (
              <div className="bg-white rounded-2xl p-12 text-center border border-[#E5D5C5] shadow-sm my-8">
                <Utensils className="w-12 h-12 text-[#C4A892] mx-auto mb-3" />
                <h3 className="text-lg font-bold text-[#2C1A11]">No matching dishes found</h3>
                <p className="text-xs text-[#735746] mt-1">
                  Try clearing your search term or switching food section filters.
                </p>
                <button
                  onClick={() => {
                    setActiveSection('All');
                    setActiveCategory('ALL');
                    setSearchQuery('');
                  }}
                  className="mt-4 px-4 py-2 bg-[#2C1A11] text-white text-xs font-bold rounded-xl"
                >
                  Reset Menu Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                {filteredMenuItems.map((item) => {
                  const inCart = cart.find((c) => c.menuItem.id === item.id);
                  return (
                    <MenuCard
                      key={item.id}
                      item={item}
                      cartQuantity={inCart ? inCart.quantity : 0}
                      onAddToCart={(itm) => handleAddToCart(itm, 1)}
                      onUpdateQuantity={handleUpdateQuantity}
                      onOpenDetail={(itm) => setCustomizingItem(itm)}
                    />
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Table Management View Mode */}
        {viewMode === 'tables' && (
          <TableManagementView
            tables={tables}
            onSelectTableForOrder={handleSelectTableForOrder}
            onUpdateTableStatus={handleUpdateTableStatus}
            onClearTable={handleClearTable}
            isAdmin={isAdminLoggedIn}
          />
        )}

        {/* Order History Mode */}
        {viewMode === 'history' && (
          <OrderHistoryModal
            orders={orderHistory}
            onViewReceipt={(order) => {
              setCurrentReceiptOrder(order);
              setIsReceiptOpen(true);
            }}
            onClearHistory={() => setOrderHistory([])}
            onReorder={handleReorder}
          />
        )}

        {/* Admin Portal Mode */}
        {viewMode === 'admin' && (
          <AdminPortal
            adminUsername={adminUsername}
            setAdminUsername={setAdminUsername}
            isAdminLoggedIn={isAdminLoggedIn}
            setIsAdminLoggedIn={setIsAdminLoggedIn}
            tables={tables}
            onUpdateTableStatus={handleUpdateTableStatus}
            orders={orderHistory}
            onUpdateOrderStatus={handleUpdateOrderStatus}
            menuItems={menuItems}
            onToggleDishAvailability={handleToggleDishAvailability}
            onUpdateDishPrice={handleUpdateDishPrice}
          />
        )}
      </main>

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        customerName={customerName}
        setCustomerName={setCustomerName}
        tableNumber={tableNumber}
        setTableNumber={setTableNumber}
        orderType={orderType}
        setOrderType={setOrderType}
        onPlaceOrder={handlePlaceOrder}
      />

      {/* Printable Receipt Modal */}
      <ReceiptModal
        isOpen={isReceiptOpen}
        onClose={() => setIsReceiptOpen(false)}
        order={currentReceiptOrder}
        onNewOrder={() => {
          setIsReceiptOpen(false);
          setViewMode('pos');
        }}
      />

      {/* Item Details & Customizer Modal */}
      <ItemCustomizerModal
        item={customizingItem}
        onClose={() => setCustomizingItem(null)}
        onAddToCart={(itm, qty, notes) => handleAddToCart(itm, qty, notes)}
      />

      {/* Footer */}
      <footer className="bg-[#2C1A11] text-[#D4B89A] border-t border-[#4A3022] mt-12 py-6 text-center text-xs">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center space-x-2">
            <span className="font-extrabold text-[#FFFBEB]">SVP HOTEL</span>
            <span>•</span>
            <span>Greetings & Hospitality</span>
          </div>
          <p className="text-[#8C6D58]">
            Interactive Food Sections, Table Occupancy & Admin Portal Application
          </p>
        </div>
      </footer>
    </div>
  );
}
