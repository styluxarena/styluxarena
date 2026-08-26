import React from 'react';
import { useShop } from '../context/ShopContext';
import {
  X,
  Package,
  Truck,
  CheckCircle2,
  Clock,
  ExternalLink,
  ShoppingBag,
} from 'lucide-react';

export const OrdersModal: React.FC = () => {
  const { isOrdersOpen, setIsOrdersOpen, orders, formatPrice, setIsCartOpen } = useShop();

  if (!isOrdersOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
      onClick={() => setIsOrdersOpen(false)}
      id="orders-modal-overlay"
    >
      <div
        className="relative bg-slate-900 border border-slate-800 rounded-lg max-w-3xl w-full overflow-hidden shadow-2xl text-slate-100 my-auto max-h-[85vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
        id="orders-modal"
      >
        {/* Header */}
        <div className="p-3.5 sm:p-4 border-b border-slate-800 flex items-center justify-between bg-slate-950 shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Package className="w-3.5 h-3.5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">
                My Orders & Delivery Tracking
              </h2>
              <p className="text-[10px] text-slate-400">
                Track live status and view digital receipts
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsOrdersOpen(false)}
            className="p-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors cursor-pointer border border-slate-700"
            id="close-orders-modal-btn"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-3.5 sm:p-4 overflow-y-auto space-y-3 flex-1">
          {orders.length === 0 ? (
            <div className="py-12 flex flex-col items-center justify-center text-center space-y-2.5">
              <div className="w-12 h-12 rounded bg-slate-950 border border-slate-800 flex items-center justify-center text-slate-500">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <h3 className="text-sm font-bold text-slate-200">No orders placed yet</h3>
              <p className="text-xs text-slate-400 max-w-sm">
                When you purchase jewelry, apparel, perfumes, skincare, or wigs, tracking info will appear here.
              </p>
            </div>
          ) : (
            orders.map((order) => (
              <div
                key={order.id}
                className="bg-slate-950 border border-slate-800 rounded p-3 sm:p-3.5 space-y-3 hover:border-amber-500/30 transition-colors"
              >
                {/* Order Summary Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 pb-2.5 border-b border-slate-800 text-xs">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono font-bold text-amber-400 text-sm">
                        {order.orderNumber}
                      </span>
                      <span className="bg-amber-500/10 text-amber-300 border border-amber-500/30 text-[10px] uppercase font-bold px-1.5 py-0.2 rounded">
                        {order.status}
                      </span>
                    </div>
                    <div className="text-[10px] text-slate-400 mt-0.5">
                      Placed on {new Date(order.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </div>
                  </div>

                  <div className="text-left sm:text-right">
                    <div className="font-bold text-white text-sm font-mono">
                      {formatPrice(order.total)}
                    </div>
                    <div className="text-[10px] text-emerald-400 font-semibold">
                      Est. Delivery: {order.estimatedDelivery}
                    </div>
                  </div>
                </div>

                {/* Tracking Progress Timeline */}
                <div className="bg-slate-900/80 p-2.5 rounded border border-slate-800">
                  <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1.5">
                    <span>Order Placed</span>
                    <span>Processing</span>
                    <span>Shipped</span>
                    <span>Delivered</span>
                  </div>
                  <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-amber-500 to-yellow-400 h-full rounded-full"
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
                <div className="space-y-1.5">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between text-xs text-slate-300">
                      <div className="flex items-center gap-2 truncate pr-2">
                        {item.image && (
                          <img
                            src={item.image}
                            alt=""
                            className="w-8 h-8 rounded object-cover border border-slate-800 shrink-0"
                          />
                        )}
                        <span className="truncate">{item.name}</span>
                        <span className="text-slate-500 font-mono">x{item.quantity}</span>
                      </div>
                      <span className="font-mono text-slate-200 shrink-0">
                        {formatPrice(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Shipping & Tracking Number */}
                <div className="pt-2 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <Truck className="w-3.5 h-3.5 text-amber-400" />
                    <span>Tracking: <strong className="text-slate-200 font-mono">{order.trackingNumber}</strong></span>
                  </div>
                  <div className="text-slate-400">
                    Ship to: <span className="text-slate-200">{order.shippingAddress.city}, {order.shippingAddress.country}</span>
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
