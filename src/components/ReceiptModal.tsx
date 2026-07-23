import React, { useState } from 'react';
import { X, Printer, Copy, Check, Share2, Sparkles, Utensils, Download } from 'lucide-react';
import { Order } from '../types';

interface ReceiptModalProps {
  isOpen: boolean;
  onClose: () => void;
  order: Order | null;
  onNewOrder: () => void;
}

export const ReceiptModal: React.FC<ReceiptModalProps> = ({
  isOpen,
  onClose,
  order,
  onNewOrder,
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen || !order) return null;

  // Generate plain text receipt matching Java stdout exactly
  const generatePlainTextReceipt = () => {
    let text = `==================================\n`;
    text += `         SVP HOTEL RECEIPT        \n`;
    text += `==================================\n`;
    text += `Order ID  : ${order.id}\n`;
    text += `Date/Time : ${order.timestamp}\n`;
    if (order.customerName) text += `Customer  : ${order.customerName}\n`;
    text += `Type      : ${order.orderType}${order.tableNumber ? ` (${order.tableNumber})` : ''}\n`;
    text += `----------------------------------\n`;

    if (order.items.length === 1) {
      const item = order.items[0];
      text += `Item      : ${item.menuItem.name}\n`;
      text += `Price     : Rs.${item.menuItem.price}\n`;
      text += `Quantity  : ${item.quantity}\n`;
    } else {
      order.items.forEach((item) => {
        text += `${item.menuItem.name.padEnd(18)} x${item.quantity}  Rs.${item.menuItem.price * item.quantity}\n`;
      });
    }

    text += `----------------------------------\n`;
    text += `Total Amt : Rs.${order.totalAmount}\n`;
    text += `==================================\n`;
    text += `     Thank You! Visit Again       \n`;
    text += `==================================\n`;
    return text;
  };

  const handleCopyText = () => {
    navigator.clipboard.writeText(generatePlainTextReceipt());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    const text = generatePlainTextReceipt();
    const element = document.createElement('a');
    const file = new Blob([text], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `SVP-Hotel-Receipt-${order.id}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
      <div className="relative w-full max-w-lg bg-[#2C1A11] rounded-3xl p-6 sm:p-8 text-[#FFFBEB] shadow-2xl border border-[#D97706]/30 my-8">
        
        {/* Top Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#4A3022] mb-6">
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-[#D97706] rounded-xl text-white">
              <Utensils className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-[#FFFBEB]">Order Confirmed!</h3>
              <p className="text-xs text-[#D4B89A]">Official SVP Hotel Customer Receipt</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-[#D4B89A] hover:text-white rounded-xl bg-[#3A2419] hover:bg-[#4A3022] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Realistic Printable Thermal Receipt Card */}
        <div
          id="printable-receipt"
          className="receipt-paper p-6 sm:p-8 rounded-2xl text-[#1C1009] font-mono-code text-xs sm:text-sm border border-[#D4B89A] shadow-inner mb-6 relative overflow-hidden"
        >
          {/* Top Receipt Decorative Header */}
          <div className="text-center space-y-1 mb-4 pb-4 border-b-2 border-dashed border-[#8C6D58]/40">
            <h2 className="text-xl sm:text-2xl font-black tracking-wider text-[#2C1A11] uppercase font-serif">
              SVP HOTEL
            </h2>
            <p className="text-[11px] font-bold text-[#735746]">Delicious Veg & Non-Veg Specialties</p>
            <p className="text-[10px] text-[#8C6D58]">No. 42, Main Road, City Center</p>
            <div className="text-[10px] text-[#523A2B] pt-1">
              Order ID: <span className="font-bold">{order.id}</span>
            </div>
            <div className="text-[10px] text-[#523A2B]">
              Date: {order.timestamp}
            </div>
            {order.customerName && (
              <div className="text-[10px] text-[#523A2B] font-bold">
                Customer: {order.customerName} ({order.orderType}{order.tableNumber ? ` - ${order.tableNumber}` : ''})
              </div>
            )}
          </div>

          {/* Receipt Body matching Java output */}
          <div className="space-y-2 mb-4">
            <div className="text-center font-bold text-sm tracking-widest text-[#2C1A11] my-2 uppercase bg-[#F5EBE1] py-1 rounded">
              SVP HOTEL RECEIPT
            </div>

            {order.items.length === 1 ? (
              /* Exact single item format from Java code */
              <div className="space-y-1 text-xs sm:text-sm pt-2">
                <div className="flex justify-between">
                  <span className="text-[#523A2B]">Item</span>
                  <span className="font-bold text-[#2C1A11]">{order.items[0].menuItem.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#523A2B]">Price</span>
                  <span className="font-bold text-[#2C1A11]">Rs.{order.items[0].menuItem.price}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#523A2B]">Quantity</span>
                  <span className="font-bold text-[#2C1A11]">{order.items[0].quantity}</span>
                </div>
              </div>
            ) : (
              /* Multi-item itemized format */
              <div className="space-y-1.5 pt-2">
                <div className="grid grid-cols-12 font-bold text-[#523A2B] text-[11px] border-b border-[#D4B89A]/60 pb-1">
                  <span className="col-span-6">ITEM</span>
                  <span className="col-span-2 text-center">QTY</span>
                  <span className="col-span-4 text-right">TOTAL</span>
                </div>
                {order.items.map((item) => (
                  <div key={item.menuItem.id} className="grid grid-cols-12 text-xs py-0.5">
                    <span className="col-span-6 font-bold truncate text-[#2C1A11]">
                      {item.menuItem.name}
                    </span>
                    <span className="col-span-2 text-center text-[#523A2B]">
                      {item.quantity}
                    </span>
                    <span className="col-span-4 text-right font-bold text-[#2C1A11]">
                      Rs.{item.menuItem.price * item.quantity}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <div className="border-t-2 border-dashed border-[#8C6D58]/40 my-3" />

            {/* Total Amt */}
            <div className="flex justify-between items-center text-sm sm:text-base font-black py-1 text-[#2C1A11]">
              <span>Total Amt :</span>
              <span className="text-lg text-[#B45309]">Rs.{order.totalAmount}</span>
            </div>

            <div className="border-t-2 border-double border-[#2C1A11] my-3" />

            {/* Footer Thank You */}
            <div className="text-center pt-2 space-y-1">
              <p className="font-extrabold text-xs sm:text-sm tracking-wider text-[#2C1A11]">
                Thank You! Visit Again
              </p>
              <p className="text-[10px] text-[#8C6D58]">
                ==================================
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons Footer */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
          <button
            onClick={handlePrint}
            className="flex items-center justify-center space-x-1.5 py-2.5 px-3 bg-[#3A2419] hover:bg-[#4A3022] text-[#F5EBE1] text-xs font-bold rounded-xl border border-[#523626] transition-colors"
          >
            <Printer className="w-4 h-4 text-[#D97706]" />
            <span>Print</span>
          </button>

          <button
            onClick={handleCopyText}
            className="flex items-center justify-center space-x-1.5 py-2.5 px-3 bg-[#3A2419] hover:bg-[#4A3022] text-[#F5EBE1] text-xs font-bold rounded-xl border border-[#523626] transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-green-400" />
                <span className="text-green-400">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-[#D97706]" />
                <span>Copy</span>
              </>
            )}
          </button>

          <button
            onClick={handleDownload}
            className="flex items-center justify-center space-x-1.5 py-2.5 px-3 bg-[#3A2419] hover:bg-[#4A3022] text-[#F5EBE1] text-xs font-bold rounded-xl border border-[#523626] transition-colors"
          >
            <Download className="w-4 h-4 text-[#D97706]" />
            <span>Download</span>
          </button>

          <button
            onClick={onNewOrder}
            className="flex items-center justify-center space-x-1.5 py-2.5 px-3 bg-[#D97706] hover:bg-[#B45309] text-white text-xs font-bold rounded-xl transition-colors shadow-md col-span-2 sm:col-span-1"
          >
            <Sparkles className="w-4 h-4" />
            <span>New Order</span>
          </button>
        </div>

      </div>
    </div>
  );
};
