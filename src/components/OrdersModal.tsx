import React from 'react';
import { useShop } from '../context/ShopContext';
import {
  X,
  Package,
  Truck,
  ShoppingBag,
} from 'lucide-react';

export const OrdersModal: React.FC = () => {
  const { isOrdersOpen, setIsOrdersOpen, orders, formatPrice } = useShop();

  if (!isOrdersOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
      onClick={() => setIsOrdersOpen(false)}
      id="orders-modal-overlay"
    >
      <div
        className="relative bg-white border border-pink-200 rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl text-slate-900 my-auto max-h-[85vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
        id="orders-modal"
      >
        {/* Header */}
        <div className="p-4 border-b border-pink-100 flex items-center justify-between bg-pink-50/70 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-pink-500 to-rose-600 flex items-center justify-center text-white shadow-md">
              <Package className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-extrabold text-slate-900 uppercase">
                My Orders & Delivery Tracking
              </h2>
              <p className="text-[10px] text-slate-500">
                Track live status and view digital receipts
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsOrdersOpen(false)}
            className="p-1.5 rounded-xl bg-white hover:bg-pink-100 text-slate-400 hover:text-pink-600 border border-pink-200 transition-colors cursor-pointer"
            id="close-orders-modal-btn"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-5 overflow-y-auto space-y-3.5 flex-1 bg-[#fff8fa]">
          {orders.length === 0 ? (
            <div className="py-12 flex flex-col items-center justify-center text-center space-y-3">
              <div className="w-14 h-14 rounded-full bg-pink-100 border border-pink-200 flex items-center justify-center text-pink-500">
                <ShoppingBag className="w-6 h-6 text-pink-600" />
              </div>
              <h3 className="text-sm font-bold text-slate-900">No orders placed yet</h3>
              <p className="text-xs text-slate-500 max-w-sm">
                When you purchase wigs, jewelry, perfumes, or salon services, tracking details will appear here.
              </p>
            </div>
          ) : (
            orders.map((order) => (
              <div
                key={order.id}
                className="bg-white border border-pink-200 rounded-2xl p-4 space-y-3.5 shadow-sm"
              >
                {/* Order Summary Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 pb-2.5 border-b border-pink-100 text-xs">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-black text-pink-600 text-sm">
                        {order.orderNumber}
                      </span>
                      <span className="bg-pink-100 text-pink-700 border border-pink-300 text-[10px] uppercase font-extrabold px-2.5 py-0.5 rounded-full">
                        {order.status}
                      </span>
                    </div>
                    <div className="text-[10px] text-slate-400 mt-0.5">
                      Placed on {new Date(order.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </div>
                  </div>

                  <div className="text-left sm:text-right">
                    <div className="font-black text-slate-900 text-sm">
                      {formatPrice(order.total)}
                    </div>
                    <div className="text-[10px] text-slate-500">
                      Est. Arrival: {order.estimatedDelivery}
                    </div>
                  </div>
                </div>

                {/* Tracking Progress Timeline */}
                <div className="bg-pink-50/70 p-3 rounded-xl border border-pink-200">
                  <div className="flex items-center justify-between text-[10px] text-slate-600 font-bold uppercase tracking-wider mb-2">
                    <span>Order Placed</span>
                    <span>Processing</span>
                    <span>Shipped</span>
                    <span>Delivered</span>
                  </div>
                  <div className="w-full bg-pink-200 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-pink-500 to-rose-600 h-full rounded-full"
                      style={{
                        width:
                          order.status === 'processing'
                            ? '35%'
                            : order.status === 'shipped'
                            ? '75%'
                            : order.status === 'delivered'
                            ? '100%'
                            : '15%',
                      }}
                    />
                  </div>
                </div>

                {/* Items List */}
                <div className="space-y-2">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between text-xs text-slate-700">
                      <div className="flex items-center gap-2.5 truncate pr-2">
                        {item.image && (
                          <img
                            src={item.image}
                            alt=""
                            className="w-8 h-8 rounded-lg object-cover border border-pink-100 shrink-0"
                          />
                        )}
                        <span className="truncate font-semibold">{item.name}</span>
                        <span className="text-slate-400 font-mono text-[11px]">x{item.quantity}</span>
                      </div>
                      <span className="font-mono font-bold text-slate-900 shrink-0">
                        {formatPrice(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Shipping & Tracking Number */}
                <div className="pt-2.5 border-t border-pink-100 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
                  <div className="flex items-center gap-1.5">
                    <Truck className="w-3.5 h-3.5 text-pink-600" />
                    <span>Tracking: <strong className="text-slate-900 font-mono font-bold">{order.trackingNumber}</strong></span>
                  </div>
                  <div>
                    Ship to: <span className="text-slate-700 font-medium">{order.shippingAddress.city}, {order.shippingAddress.country}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
