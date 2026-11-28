import React from 'react';
import { CheckCircle2, MessageCircle, Package, Truck } from 'lucide-react';
import { OrderRecord, RouteId } from '../types';
import { formatBDT } from '../utils/format';
import { SareeWeaveVisual } from '../components/TextileArtwork';

interface ConfirmationPageProps {
  order: OrderRecord | null;
  onNavigate: (route: RouteId, param?: string) => void;
}

export const ConfirmationPage: React.FC<ConfirmationPageProps> = ({ order, onNavigate }) => {
  if (!order) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="font-editorial text-3xl text-[#2A2024]">No recent order found</h1>
        <button
          type="button"
          onClick={() => onNavigate('shop')}
          className="px-6 py-3 bg-[#733F50] text-[#F5EFE6] text-xs font-semibold uppercase rounded-[3px]"
        >
          Explore Sarees
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-16 pb-20 space-y-8">
      {/* Forest Green Success Banner */}
      <div className="bg-[#526B59] text-[#F5EFE6] rounded-[4px] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#F5EFE6]/90">
            <CheckCircle2 className="w-4 h-4" />
            Order Confirmed
          </div>
          <h1 className="font-editorial text-3xl sm:text-4xl font-medium">
            Thank you, {order.customerName}.
          </h1>
          <p className="text-sm text-[#F5EFE6]/90">
            Order <strong className="tabular-nums">{order.orderNumber}</strong> has been received at our Banani studio.
          </p>
        </div>

        <div className="bg-[#F5EFE6] text-[#2A2024] px-4 py-3 rounded-[3px] shrink-0">
          <p className="text-[11px] uppercase tracking-[0.1em] text-[#5C4E53]">Estimated Arrival</p>
          <p className="font-editorial text-lg font-semibold text-[#526B59]">{order.deliveryEta}</p>
        </div>
      </div>

      {/* Payment & Delivery Details */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="p-5 bg-[#FAF6F0] border border-[#E3D9CB] rounded-[4px] space-y-2">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5C4E53] flex items-center gap-1.5">
            <Truck className="w-3.5 h-3.5 text-[#733F50]" />
            Shipping To
          </p>
          <p className="text-sm font-semibold text-[#2A2024]">{order.customerName}</p>
          <p className="text-xs text-[#5C4E53] tabular-nums">{order.phone}</p>
          <p className="text-xs text-[#5C4E53]">
            {order.addressLine}, {order.upazila}, {order.district}, {order.division}
          </p>
        </div>

        <div className="p-5 bg-[#FAF6F0] border border-[#E3D9CB] rounded-[4px] space-y-2">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5C4E53] flex items-center gap-1.5">
            <Package className="w-3.5 h-3.5 text-[#733F50]" />
            Payment Details
          </p>
          <p className="text-sm font-semibold text-[#2A2024] uppercase">
            {order.paymentMethod === 'cod'
              ? 'Cash on Delivery'
              : order.paymentMethod === 'bkash'
              ? 'bKash Merchant Payment'
              : order.paymentMethod === 'nagad'
              ? 'Nagad Merchant Payment'
              : 'Card Payment'}
          </p>
          {order.trxId ? (
            <p className="text-xs text-[#526B59] font-medium">
              TrxID submitted: <span className="tabular-nums font-semibold">{order.trxId}</span> (verifying)
            </p>
          ) : (
            <p className="text-xs text-[#5C4E53]">
              {order.paymentMethod === 'cod'
                ? `Please keep ${formatBDT(order.total)} ready in cash on delivery.`
                : 'Payment gateway receipt verified.'}
            </p>
          )}
        </div>
      </div>

      {/* Order Items */}
      <div className="bg-[#FAF6F0] border border-[#E3D9CB] rounded-[4px] p-5 sm:p-6 space-y-4">
        <h2 className="font-editorial text-2xl text-[#2A2024]">Order Summary</h2>
        <ul className="divide-y divide-[#E3D9CB]">
          {order.items.map((item, idx) => (
            <li key={idx} className="py-3 flex items-center gap-3.5">
              <div className="w-14 h-16 rounded-[2px] overflow-hidden border border-[#E3D9CB] shrink-0">
                {item.image ? (
                  <img src={item.image} alt={item.name} referrerPolicy="no-referrer" className="w-full h-full object-cover object-top" />
                ) : (
                  <SareeWeaveVisual hex={item.hex} borderHex={item.borderHex} weaveStyle={item.weaveStyle} />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-editorial text-base text-[#2A2024]">{item.name}</p>
                <p className="text-xs text-[#5C4E53]">
                  {item.colorwayName} · Qty {item.quantity}
                </p>
              </div>
              <span className="text-sm font-semibold tabular-nums text-[#2A2024]">
                {formatBDT(item.price * item.quantity)}
              </span>
            </li>
          ))}
        </ul>

        <div className="pt-4 border-t border-[#E3D9CB] space-y-1.5 text-sm">
          <div className="flex justify-between text-[#5C4E53]">
            <span>Subtotal</span>
            <span className="tabular-nums">{formatBDT(order.subtotal)}</span>
          </div>
          {order.discount > 0 && (
            <div className="flex justify-between text-[#526B59]">
              <span>Discount</span>
              <span className="tabular-nums">-{formatBDT(order.discount)}</span>
            </div>
          )}
          <div className="flex justify-between text-[#5C4E53]">
            <span>Delivery ({order.district})</span>
            <span className="tabular-nums">{order.deliveryFee === 0 ? 'Free' : formatBDT(order.deliveryFee)}</span>
          </div>
          <div className="flex justify-between text-base font-semibold pt-2 border-t border-[#E3D9CB]">
            <span>Total</span>
            <span className="tabular-nums text-[#733F50]">{formatBDT(order.total)}</span>
          </div>
        </div>
      </div>

      {/* Next Actions */}
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => onNavigate('account')}
          className="min-h-[44px] px-5 py-2.5 bg-[#733F50] hover:bg-[#582939] text-[#F5EFE6] text-xs font-semibold uppercase tracking-[0.08em] rounded-[3px]"
        >
          Track Order Status
        </button>
        <button
          type="button"
          onClick={() => onNavigate('shop')}
          className="min-h-[44px] px-5 py-2.5 border border-[#733F50] text-[#733F50] hover:bg-white text-xs font-semibold uppercase tracking-[0.08em] rounded-[3px]"
        >
          Continue Shopping
        </button>
        <a
          href="https://wa.me/8801711002450"
          target="_blank"
          rel="noreferrer"
          className="min-h-[44px] px-4 py-2.5 border border-[#526B59] text-[#526B59] text-xs font-semibold rounded-[3px] inline-flex items-center gap-1.5"
        >
          <MessageCircle className="w-4 h-4" />
          WhatsApp Support
        </a>
      </div>
    </div>
  );
};
