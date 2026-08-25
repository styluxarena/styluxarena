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
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
      onClick={() => setIsOrdersOpen(false)}
      id="orders-modal-overlay"
    >
      <div
        className="relative bg-white border border-slate-200 rounded-lg max-w-3xl w-full overflow-hidden shadow-2xl text-slate-900 my-auto max-h-[85vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
        id="orders-modal"
      >
        {/* Header */}
        <div className="p-3.5 sm:p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50 shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded bg-indigo-50 border border-indigo-200 flex items-center justify-center text-indigo-600">
              <Package className="w-3.5 h-3.5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                My Orders & Delivery Tracking
              </h2>
              <p className="text-[10px] text-slate-500">
                Track live status and view receipts
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsOrdersOpen(false)}
            className="p-1.5 rounded bg-white hover:bg-slate-200 text-slate-500 hover:text-slate-900 transition-colors cursor-pointer border border-slate-200"
            id="close-orders-modal-btn"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-3.5 sm:p-4 overflow-y-auto space-y-3 flex-1">
          {orders.length === 0 ? (
            <div className="py-12 flex flex-col items-center justify-center text-center space-y-2.5">
              <div className="w-12 h-12 rounded bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <h3 className="text-sm font-bold text-slate-900">No orders placed yet</h3>
              <p className="text-xs text-slate-500 max-w-sm">
                When you purchase jewelry, apparel, perfumes, skincare, or drinks, tracking info will appear here.
              </p>
            </div>
          ) : (
            orders.map((order) => (
              <div
                key={order.id}
                className="bg-white border border-slate-200 rounded p-3 sm:p-3.5 space-y-3 hover:border-slate-300 transition-colors"
              >
                {/* Order Summary Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 pb-2.5 border-b border-slate-200 text-xs">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono font-bold text-indigo-600 text-sm">
                        {order.orderNumber}
                      </span>
                      <span className="bg-indigo-50 text-indigo-700 border border-indigo-200 text-[10px] uppercase font-bold px-1.5 py-0.2 rounded">
                        {order.status}
                      </span>
                    </div>
                    <div className="text-[10px] text-slate-500 mt-0.5">
                      Placed on {new Date(order.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </div>
                  </div>

                  <div className="text-left sm:text-right">
                    <div className="font-bold text-slate-900 text-sm font-mono">
                      {formatPrice(order.total)}
                    </div>
                    <div className="text-[10px] text-emerald-600 font-semibold">
                      Est. Delivery: {order.estimatedDelivery}
                    </div>
                  </div>
                </div>

                {/* Tracking Progress Timeline */}
                <div className="bg-slate-50 p-2.5 rounded border border-slate-200">
                  <div className="flex items-center justify-between text-[10px] text-slate-500 mb-1.5">
                    <span className="font-mono">Tracking: <strong className="text-slate-800">{order.trackingNumber}</strong></span>
                    <span className="text-indigo-600 font-bold">{order.deliveryMethod.toUpperCase()} EXPRESS</span>
                  </div>

                  <div className="grid grid-cols-4 gap-1 text-center text-[10px]">
                    <div className="flex flex-col items-center gap-0.5">
                      <div className="w-4 h-4 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-[9px]">✓</div>
                      <span className="text-slate-700 font-medium">Placed</span>
                    </div>
                    <div className="flex flex-col items-center gap-0.5">
                      <div className="w-4 h-4 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-[9px]">✓</div>
                      <span className="text-slate-700 font-medium">Boxed</span>
                    </div>
                    <div className="flex flex-col items-center gap-0.5">
                      <div className="w-4 h-4 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-[9px] animate-pulse">🚚</div>
                      <span className="text-indigo-600 font-bold">Transit</span>
                    </div>
                    <div className="flex flex-col items-center gap-0.5">
                      <div className="w-4 h-4 rounded-full bg-slate-200 text-slate-400 flex items-center justify-center font-bold text-[9px]">4</div>
                      <span className="text-slate-400">Delivered</span>
                    </div>
                  </div>
                </div>

                {/* Items in Order */}
                <div className="space-y-1.5">
                  <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                    Package Contents ({order.items.length} items)
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {order.items.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2 bg-slate-50 p-1.5 rounded border border-slate-200 text-xs"
                      >
                        <img src={item.image} alt="" className="w-8 h-8 rounded object-cover" />
                        <div className="flex-1 min-w-0">
                          <div className="font-bold text-slate-900 truncate text-[11px]">{item.name}</div>
                          <div className="text-[10px] text-slate-500">
                            Qty: {item.quantity} × {formatPrice(item.unitPrice)}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Delivery Address */}
                <div className="text-[10px] text-slate-500 border-t border-slate-200 pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <span>
                    Delivering to: <strong className="text-slate-800">{order.customerName}</strong> ({order.shippingAddress.city}, {order.shippingAddress.country})
                  </span>
                  <span className="text-slate-500">
                    Payment: <strong className="text-indigo-600 uppercase">{order.paymentMethod}</strong>
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
