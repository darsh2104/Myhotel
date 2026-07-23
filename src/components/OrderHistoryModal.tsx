import React from 'react';
import { History, Receipt, Trash2, Calendar, ShoppingBag, Utensils, ArrowRight } from 'lucide-react';
import { Order } from '../types';

interface OrderHistoryModalProps {
  orders: Order[];
  onViewReceipt: (order: Order) => void;
  onClearHistory: () => void;
  onReorder: (order: Order) => void;
}

export const OrderHistoryModal: React.FC<OrderHistoryModalProps> = ({
  orders,
  onViewReceipt,
  onClearHistory,
  onReorder,
}) => {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header Banner */}
      <div className="bg-[#2C1A11] p-6 rounded-2xl text-[#FFFBEB] border border-[#4A3022] shadow-lg flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-[#D97706] rounded-xl text-white">
            <History className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold font-serif text-[#FFFBEB]">Past SVP Hotel Receipts</h2>
            <p className="text-xs text-[#D4B89A]">
              View receipts and re-order previous meals from your session history
            </p>
          </div>
        </div>

        {orders.length > 0 && (
          <button
            onClick={onClearHistory}
            className="flex items-center space-x-1.5 px-3.5 py-2 bg-[#3A2419] hover:bg-[#4A3022] text-[#D4B89A] hover:text-white text-xs font-bold rounded-xl border border-[#523626] transition-colors"
          >
            <Trash2 className="w-4 h-4 text-red-400" />
            <span>Clear History</span>
          </button>
        )}
      </div>

      {/* Orders List */}
      {orders.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-[#E5D5C5] shadow-sm">
          <div className="w-16 h-16 rounded-2xl bg-[#F8F3EC] flex items-center justify-center mx-auto mb-3 border border-[#E5D5C5]">
            <Utensils className="w-8 h-8 text-[#C4A892]" />
          </div>
          <h3 className="text-base font-bold text-[#2C1A11]">No order history yet</h3>
          <p className="text-xs text-[#735746] max-w-sm mx-auto mt-1">
            When you place orders in the POS or Java console simulator, your receipts will be saved here for quick reference.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-white p-5 rounded-2xl border border-[#E5D5C5] shadow-sm hover:shadow-md transition-shadow flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-1.5 flex-1">
                <div className="flex items-center space-x-3">
                  <span className="font-extrabold font-mono text-sm text-[#2C1A11]">
                    {order.id}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#F8F3EC] text-[#B45309] border border-[#E5D5C5]">
                    {order.orderType} {order.tableNumber ? `(${order.tableNumber})` : ''}
                  </span>
                  {order.customerName && (
                    <span className="text-xs font-bold text-[#735746]">
                      👤 {order.customerName}
                    </span>
                  )}
                </div>

                <div className="text-xs text-[#735746] flex items-center space-x-1">
                  <Calendar className="w-3.5 h-3.5 text-[#D97706]" />
                  <span>{order.timestamp}</span>
                </div>

                <div className="text-xs font-semibold text-[#523A2B] pt-1">
                  {order.items.map((i) => `${i.menuItem.name} (x${i.quantity})`).join(', ')}
                </div>
              </div>

              {/* Total & Action Buttons */}
              <div className="flex items-center justify-between md:justify-end space-x-4 border-t md:border-t-0 pt-3 md:pt-0 border-[#F0E4D8]">
                <div className="text-right">
                  <span className="text-[10px] text-[#8C6D58] block">Total Amount</span>
                  <span className="text-lg font-black text-[#D97706]">
                    Rs.{order.totalAmount}/-
                  </span>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => onViewReceipt(order)}
                    className="flex items-center space-x-1.5 px-3.5 py-2 bg-[#F8F3EC] hover:bg-[#EFE5D9] text-[#2C1A11] text-xs font-bold rounded-xl border border-[#E5D5C5] transition-colors"
                  >
                    <Receipt className="w-4 h-4 text-[#D97706]" />
                    <span>View Receipt</span>
                  </button>

                  <button
                    onClick={() => onReorder(order)}
                    className="flex items-center space-x-1.5 px-3.5 py-2 bg-[#2C1A11] hover:bg-[#4A3022] text-[#FFFBEB] text-xs font-bold rounded-xl transition-colors shadow-sm"
                  >
                    <ShoppingBag className="w-4 h-4 text-[#FBBF24]" />
                    <span>Re-order</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
