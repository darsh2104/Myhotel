import React, { useState } from 'react';
import { TableInfo, TableStatus } from '../types';
import { Users, CheckCircle2, Clock, CalendarCheck, Utensils, Plus, ShieldAlert, ArrowRight, UserCheck, AlertCircle } from 'lucide-react';

interface TableManagementViewProps {
  tables: TableInfo[];
  onSelectTableForOrder: (table: TableInfo) => void;
  onUpdateTableStatus: (tableId: string, status: TableStatus, customerName?: string) => void;
  onClearTable: (tableId: string) => void;
  isAdmin: boolean;
}

export const TableManagementView: React.FC<TableManagementViewProps> = ({
  tables,
  onSelectTableForOrder,
  onUpdateTableStatus,
  onClearTable,
  isAdmin,
}) => {
  const [selectedStatus, setSelectedStatus] = useState<TableStatus | 'ALL'>('ALL');
  const [selectedSection, setSelectedSection] = useState<string>('ALL');
  const [reservationModalTable, setReservationModalTable] = useState<TableInfo | null>(null);
  const [resCustomerName, setResCustomerName] = useState('');

  const freeCount = tables.filter((t) => t.status === 'Free').length;
  const occupiedCount = tables.filter((t) => t.status === 'Occupied').length;
  const reservedCount = tables.filter((t) => t.status === 'Reserved').length;

  const sections = ['ALL', 'Main Hall', 'AC Section', 'Family Garden', 'VIP Booth'];

  const filteredTables = tables.filter((t) => {
    const matchesStatus = selectedStatus === 'ALL' || t.status === selectedStatus;
    const matchesSection = selectedSection === 'ALL' || t.section === selectedSection;
    return matchesStatus && matchesSection;
  });

  const handleReserveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (reservationModalTable && resCustomerName.trim()) {
      onUpdateTableStatus(reservationModalTable.id, 'Reserved', resCustomerName.trim());
      setReservationModalTable(null);
      setResCustomerName('');
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header & Metrics Banner */}
      <div className="bg-[#3A2218] text-[#FFFBEB] p-5 sm:p-6 rounded-2xl shadow-md border border-[#4A3022]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center space-x-2 text-amber-400 text-xs font-bold uppercase tracking-wider mb-1">
              <Utensils className="w-4 h-4" />
              <span>SVP Hotel Live Floor Plan</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white">
              Dining Table Occupancy & Reservations
            </h2>
            <p className="text-xs sm:text-sm text-[#D4B89A] mt-1">
              Real-time table status tracking, guest seating, and bill clearance.
            </p>
          </div>

          {isAdmin && (
            <div className="bg-amber-500/20 border border-amber-500/40 px-3 py-1.5 rounded-xl text-xs font-bold text-amber-300 flex items-center space-x-2 self-start md:self-auto">
              <UserCheck className="w-4 h-4 text-amber-400" />
              <span>Admin Control Enabled</span>
            </div>
          )}
        </div>

        {/* Live Counters */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="bg-[#2A170F]/80 border border-[#4A3022] p-3.5 rounded-xl flex items-center justify-between">
            <div>
              <p className="text-[11px] font-semibold text-[#D4B89A] uppercase">Total Tables</p>
              <p className="text-xl font-black text-white mt-0.5">{tables.length}</p>
            </div>
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center font-bold">
              📊
            </div>
          </div>

          <div className="bg-emerald-950/50 border border-emerald-800/40 p-3.5 rounded-xl flex items-center justify-between">
            <div>
              <p className="text-[11px] font-semibold text-emerald-300 uppercase">Free (Available)</p>
              <p className="text-xl font-black text-emerald-400 mt-0.5">{freeCount}</p>
            </div>
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
              🟢
            </div>
          </div>

          <div className="bg-rose-950/50 border border-rose-800/40 p-3.5 rounded-xl flex items-center justify-between">
            <div>
              <p className="text-[11px] font-semibold text-rose-300 uppercase">Occupied (Dining)</p>
              <p className="text-xl font-black text-rose-400 mt-0.5">{occupiedCount}</p>
            </div>
            <div className="w-8 h-8 rounded-lg bg-rose-500/20 text-rose-400 flex items-center justify-center font-bold">
              🔴
            </div>
          </div>

          <div className="bg-amber-950/50 border border-amber-800/40 p-3.5 rounded-xl flex items-center justify-between">
            <div>
              <p className="text-[11px] font-semibold text-amber-300 uppercase">Reserved</p>
              <p className="text-xl font-black text-amber-400 mt-0.5">{reservedCount}</p>
            </div>
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
              🟡
            </div>
          </div>
        </div>
      </div>

      {/* Filter Controls Bar */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-[#E5D5C5] flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Status Filters */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-1 no-scrollbar">
          <span className="text-xs font-bold text-[#8C6D58] shrink-0 mr-1">Status:</span>
          <button
            onClick={() => setSelectedStatus('ALL')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 transition-all ${
              selectedStatus === 'ALL'
                ? 'bg-[#3A2218] text-white shadow-sm'
                : 'bg-[#F9F6F0] text-[#523A2B] hover:bg-[#EFE5D9] border border-[#E5D5C5]'
            }`}
          >
            All Tables ({tables.length})
          </button>
          <button
            onClick={() => setSelectedStatus('Free')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 transition-all ${
              selectedStatus === 'Free'
                ? 'bg-[#15803D] text-white shadow-sm'
                : 'bg-[#F0FDF4] text-[#166534] hover:bg-[#DCFCE7] border border-[#BBF7D0]'
            }`}
          >
            🟢 Free ({freeCount})
          </button>
          <button
            onClick={() => setSelectedStatus('Occupied')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 transition-all ${
              selectedStatus === 'Occupied'
                ? 'bg-[#B91C1C] text-white shadow-sm'
                : 'bg-[#FEF2F2] text-[#991B1B] hover:bg-[#FEE2E2] border border-[#FECACA]'
            }`}
          >
            🔴 Occupied ({occupiedCount})
          </button>
          <button
            onClick={() => setSelectedStatus('Reserved')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 transition-all ${
              selectedStatus === 'Reserved'
                ? 'bg-[#D97706] text-white shadow-sm'
                : 'bg-[#FFFBEB] text-[#B45309] hover:bg-[#FEF3C7] border border-[#FDE68A]'
            }`}
          >
            🟡 Reserved ({reservedCount})
          </button>
        </div>

        {/* Section Filter */}
        <div className="flex items-center space-x-2">
          <span className="text-xs font-bold text-[#8C6D58] shrink-0">Section:</span>
          <select
            value={selectedSection}
            onChange={(e) => setSelectedSection(e.target.value)}
            className="bg-[#F9F6F0] text-[#2C1A11] border border-[#E5D5C5] rounded-xl px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-[#D97706] text-xs font-bold"
          >
            {sections.map((sec) => (
              <option key={sec} value={sec}>
                {sec === 'ALL' ? 'All Hotel Sections' : sec}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Tables Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredTables.map((tbl) => {
          const isFree = tbl.status === 'Free';
          const isOccupied = tbl.status === 'Occupied';
          const isReserved = tbl.status === 'Reserved';

          return (
            <div
              key={tbl.id}
              className={`rounded-2xl p-5 border transition-all relative flex flex-col justify-between ${
                isFree
                  ? 'bg-emerald-50/50 border-emerald-200 hover:border-emerald-400 hover:shadow-md'
                  : isOccupied
                  ? 'bg-rose-50/60 border-rose-200 shadow-sm'
                  : 'bg-amber-50/60 border-amber-200 shadow-sm'
              }`}
            >
              <div>
                {/* Table Header Row */}
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="text-lg font-black text-[#2C1A11]">{tbl.number}</span>
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-black/5 text-[#523A2B]">
                        {tbl.section}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-[#8C6D58] mt-0.5 flex items-center space-x-1">
                      <Users className="w-3.5 h-3.5" />
                      <span>{tbl.capacity} Guests Seating</span>
                    </p>
                  </div>

                  {/* Status Badge */}
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider flex items-center space-x-1 ${
                      isFree
                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                        : isOccupied
                        ? 'bg-rose-100 text-rose-800 border border-rose-300'
                        : 'bg-amber-100 text-amber-800 border border-amber-300'
                    }`}
                  >
                    <span className="w-2 h-2 rounded-full animate-pulse mr-1"
                      style={{
                        backgroundColor: isFree ? '#166534' : isOccupied ? '#991B1B' : '#B45309'
                      }}
                    />
                    {tbl.status}
                  </span>
                </div>

                {/* Table Dynamic Details */}
                <div className="my-3 py-3 border-y border-black/5 text-xs space-y-1.5">
                  {isFree && (
                    <div className="text-emerald-700 font-medium flex items-center space-x-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>Ready to seat guests immediately</span>
                    </div>
                  )}

                  {isOccupied && (
                    <div className="space-y-1">
                      <div className="flex justify-between font-bold text-[#2C1A11]">
                        <span>Guest:</span>
                        <span className="text-rose-900">{tbl.customerName || 'Walk-in Guest'}</span>
                      </div>
                      <div className="flex justify-between text-[#523A2B]">
                        <span>Order ID:</span>
                        <span className="font-mono font-semibold">{tbl.activeOrderId || 'Dine-In'}</span>
                      </div>
                      <div className="flex justify-between text-[#523A2B]">
                        <span>Active Items:</span>
                        <span className="font-bold">{tbl.itemsCount || 0} items</span>
                      </div>
                      <div className="flex justify-between font-extrabold text-sm text-[#2C1A11] pt-1 border-t border-rose-200">
                        <span>Current Bill:</span>
                        <span className="text-rose-700">₹{tbl.totalAmount || 0}</span>
                      </div>
                      {tbl.occupiedSince && (
                        <p className="text-[10px] text-[#8C6D58] flex items-center space-x-1 pt-0.5">
                          <Clock className="w-3 h-3 text-[#D97706]" />
                          <span>Seated: {tbl.occupiedSince}</span>
                        </p>
                      )}
                    </div>
                  )}

                  {isReserved && (
                    <div className="space-y-1 text-amber-900">
                      <div className="flex justify-between font-bold">
                        <span>Reserved for:</span>
                        <span>{tbl.customerName || 'Guest Reservation'}</span>
                      </div>
                      <div className="flex items-center space-x-1 text-[11px] text-amber-700">
                        <CalendarCheck className="w-3.5 h-3.5" />
                        <span>Holding table for booking</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-2 pt-2 space-y-2">
                {isFree && (
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => onSelectTableForOrder(tbl)}
                      className="w-full bg-[#15803D] hover:bg-[#166534] text-white py-2 px-3 rounded-xl text-xs font-bold transition-all shadow-sm flex items-center justify-center space-x-1"
                    >
                      <Utensils className="w-3.5 h-3.5" />
                      <span>Take Order</span>
                    </button>

                    <button
                      onClick={() => setReservationModalTable(tbl)}
                      className="w-full bg-[#F9F6F0] hover:bg-[#EFE5D9] text-[#523A2B] border border-[#E5D5C5] py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center space-x-1"
                    >
                      <CalendarCheck className="w-3.5 h-3.5 text-[#D97706]" />
                      <span>Reserve</span>
                    </button>
                  </div>
                )}

                {isOccupied && (
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => onSelectTableForOrder(tbl)}
                      className="w-full bg-[#3A2218] hover:bg-[#2A170F] text-white py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center space-x-1"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Dishes</span>
                    </button>

                    <button
                      onClick={() => onClearTable(tbl.id)}
                      className="w-full bg-[#B91C1C] hover:bg-[#991B1B] text-white py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center space-x-1 shadow-sm"
                      title="Clear bill and release table"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Free Table</span>
                    </button>
                  </div>
                )}

                {isReserved && (
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => {
                        onUpdateTableStatus(tbl.id, 'Occupied', tbl.customerName);
                        onSelectTableForOrder(tbl);
                      }}
                      className="w-full bg-[#D97706] hover:bg-[#B45309] text-white py-2 px-3 rounded-xl text-xs font-bold transition-all shadow-sm flex items-center justify-center space-x-1"
                    >
                      <ArrowRight className="w-3.5 h-3.5" />
                      <span>Seat Guest</span>
                    </button>

                    <button
                      onClick={() => onClearTable(tbl.id)}
                      className="w-full bg-[#F9F6F0] hover:bg-[#EFE5D9] text-[#523A2B] border border-[#E5D5C5] py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center space-x-1"
                    >
                      <span>Cancel Res</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Reservation Modal */}
      {reservationModalTable && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-[#E5D5C5] animate-in fade-in zoom-in-95">
            <h3 className="text-lg font-black text-[#2C1A11] mb-1">
              Reserve {reservationModalTable.number}
            </h3>
            <p className="text-xs text-[#8C6D58] mb-4">
              Enter customer details to reserve this {reservationModalTable.capacity}-seater table in {reservationModalTable.section}.
            </p>

            <form onSubmit={handleReserveSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#523A2B] uppercase tracking-wider mb-1">
                  Customer Name / Reservation Note
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Mr. Ramesh (8:30 PM)"
                  value={resCustomerName}
                  onChange={(e) => setResCustomerName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#F9F6F0] border border-[#E5D5C5] rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#D97706]"
                />
              </div>

              <div className="flex items-center justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setReservationModalTable(null)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-[#523A2B] hover:bg-[#F9F6F0] border border-[#E5D5C5]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-[#D97706] text-white hover:bg-[#B45309] shadow-md"
                >
                  Confirm Reservation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
