import React, { useMemo, useState } from 'react';
import { AlertCircle, Check, Lock, ShieldCheck, Truck } from 'lucide-react';
import { BANGLADESH_DIVISIONS } from '../data/bangladesh';
import { PRODUCTS } from '../data/catalog';
import { CartItem, OrderRecord, PaymentMethod, RouteId } from '../types';
import { formatBDT, getDeliveryEstimate, validateBDPhone } from '../utils/format';
import { SareeWeaveVisual } from '../components/TextileArtwork';

interface CheckoutPageProps {
  items: CartItem[];
  promoCode: string;
  onPlaceOrder: (order: OrderRecord) => void;
  onNavigate: (route: RouteId) => void;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({
  items,
  promoCode,
  onPlaceOrder,
  onNavigate,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [division, setDivision] = useState('Dhaka');
  const [district, setDistrict] = useState('Dhaka');
  const [upazila, setUpazila] = useState('Banani');
  const [addressLine, setAddressLine] = useState('');
  const [deliveryNotes, setDeliveryNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const [trxId, setTrxId] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  const detailed = useMemo(
    () =>
      items
        .map((item) => {
          const product = PRODUCTS.find((p) => p.id === item.productId);
          if (!product) return null;
          const colorway =
            product.colorways.find((c) => c.id === item.colorwayId) ?? product.colorways[0];
          return { ...item, product, colorway };
        })
        .filter(Boolean) as Array<{
        productId: string;
        colorwayId: string;
        quantity: number;
        product: (typeof PRODUCTS)[number];
        colorway: (typeof PRODUCTS)[number]['colorways'][number];
      }>,
    [items]
  );

  const selectedDivisionObj =
    BANGLADESH_DIVISIONS.find((d) => d.name === division) ?? BANGLADESH_DIVISIONS[0];
  const selectedDistrictObj =
    selectedDivisionObj.districts.find((dt) => dt.name === district) ??
    selectedDivisionObj.districts[0];

  const handleDivisionChange = (newDiv: string) => {
    setDivision(newDiv);
    const divObj = BANGLADESH_DIVISIONS.find((d) => d.name === newDiv) ?? BANGLADESH_DIVISIONS[0];
    const firstDist = divObj.districts[0];
    setDistrict(firstDist.name);
    setUpazila(firstDist.upazilas[0] ?? '');
  };

  const handleDistrictChange = (newDist: string) => {
    setDistrict(newDist);
    const distObj = selectedDivisionObj.districts.find((d) => d.name === newDist);
    setUpazila(distObj?.upazilas[0] ?? '');
  };

  const subtotal = detailed.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  const discount = promoCode.toUpperCase() === 'BINDLE10' ? Math.round(subtotal * 0.1) : 0;
  const estimate = getDeliveryEstimate(district);
  const deliveryFee = subtotal >= 2500 ? 0 : estimate.fee;
  const total = Math.max(0, subtotal - discount + deliveryFee);

  if (detailed.length === 0) {
    return (
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-16 text-center space-y-4">
        <h1 className="font-editorial text-3xl text-[#2A2024]">Your bag is empty</h1>
        <p className="text-sm text-[#5C4E53]">Add a saree to proceed with guest checkout.</p>
        <button
          type="button"
          onClick={() => onNavigate('shop')}
          className="px-6 py-3 bg-[#733F50] text-[#F5EFE6] text-xs font-semibold uppercase tracking-[0.08em] rounded-[3px]"
        >
          Browse Sarees
        </button>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!customerName.trim()) nextErrors.customerName = 'Please enter recipient name.';
    const phoneCheck = validateBDPhone(phone);
    if (!phoneCheck.valid) nextErrors.phone = phoneCheck.message ?? 'Invalid Bangladesh mobile number.';
    if (!addressLine.trim() || addressLine.trim().length < 6) {
      nextErrors.addressLine = 'Please enter house, road, and area details.';
    }
    if ((paymentMethod === 'bkash' || paymentMethod === 'nagad') && trxId.trim().length < 6) {
      nextErrors.trxId = `Enter your ${paymentMethod === 'bkash' ? 'bKash' : 'Nagad'} TrxID (e.g. BGD9K24L81).`;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    setTimeout(() => {
      const orderNum = `BND-${Math.floor(104200 + Math.random() * 89000)}`;
      const record: OrderRecord = {
        orderNumber: orderNum,
        createdAt: new Date().toLocaleDateString('en-GB', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        }),
        customerName: customerName.trim(),
        phone: phoneCheck.normalized,
        email: email.trim() || undefined,
        division,
        district,
        upazila,
        addressLine: addressLine.trim(),
        deliveryNotes: deliveryNotes.trim() || undefined,
        deliveryMethod: estimate.zone,
        deliveryFee,
        deliveryEta: estimate.eta,
        paymentMethod,
        trxId: trxId.trim() || undefined,
        items: detailed.map((d) => ({
          productId: d.product.id,
          name: d.product.name,
          colorwayName: d.colorway.name,
          price: d.product.price,
          quantity: d.quantity,
          image: d.product.image && d.product.colorways[0].id === d.colorway.id ? d.product.image : undefined,
          weaveStyle: d.product.weaveStyle,
          hex: d.colorway.hex,
          borderHex: d.colorway.borderHex,
        })),
        subtotal,
        discount,
        total,
        status: 'Confirmed',
      };
      setSubmitting(false);
      onPlaceOrder(record);
    }, 350);
  };

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-8 sm:py-12 pb-20">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-6 border-b border-[#E3D9CB]">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C4E53]">
            Guest-Friendly · No Account Required
          </p>
          <h1 className="font-editorial text-3xl sm:text-4xl font-medium text-[#2A2024] mt-1">
            Checkout
          </h1>
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#526B59]">
          <Lock className="w-3.5 h-3.5" />
          Encrypted Bangladesh Checkout
        </span>
      </div>

      <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8">
        {/* Left: Contact, Address, Delivery & Payment */}
        <div className="lg:col-span-7 space-y-8">
          {/* 1. Contact */}
          <section className="bg-[#FAF6F0] border border-[#E3D9CB] rounded-[4px] p-5 sm:p-6 space-y-4">
            <h2 className="font-editorial text-2xl text-[#2A2024]">01. Contact Details</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="chk-name" className="block text-xs font-semibold text-[#2A2024] mb-1.5">
                  Full Name *
                </label>
                <input
                  id="chk-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Tasnim Tabassum"
                  className={`w-full min-h-[44px] px-3.5 py-2 bg-white border rounded-[3px] text-sm focus:outline-none ${
                    errors.customerName ? 'border-[#ba1a1a]' : 'border-[#E3D9CB] focus:border-[#733F50]'
                  }`}
                />
                {errors.customerName && (
                  <p className="mt-1 text-xs text-[#ba1a1a] flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" /> {errors.customerName}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="chk-phone" className="block text-xs font-semibold text-[#2A2024] mb-1.5">
                  Bangladesh Mobile (+880) *
                </label>
                <div className="flex">
                  <span className="inline-flex items-center px-3 bg-[#EFE6D8] border border-r-0 border-[#E3D9CB] rounded-l-[3px] text-xs font-semibold text-[#2A2024] tabular-nums">
                    +880
                  </span>
                  <input
                    id="chk-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="1712-345678"
                    className={`w-full min-h-[44px] px-3.5 py-2 bg-white border rounded-r-[3px] text-sm tabular-nums focus:outline-none ${
                      errors.phone ? 'border-[#ba1a1a]' : 'border-[#E3D9CB] focus:border-[#733F50]'
                    }`}
                  />
                </div>
                {errors.phone && (
                  <p className="mt-1 text-xs text-[#ba1a1a] flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" /> {errors.phone}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="chk-email" className="block text-xs font-semibold text-[#2A2024] mb-1.5">
                Email (optional, for digital receipt)
              </label>
              <input
                id="chk-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full min-h-[44px] px-3.5 py-2 bg-white border border-[#E3D9CB] rounded-[3px] text-sm focus:border-[#733F50] focus:outline-none"
              />
            </div>
          </section>

          {/* 2. Shipping Address (8 Divisions -> 64 Districts -> Upazila/Thana) */}
          <section className="bg-[#FAF6F0] border border-[#E3D9CB] rounded-[4px] p-5 sm:p-6 space-y-4">
            <h2 className="font-editorial text-2xl text-[#2A2024]">02. Delivery Address</h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label htmlFor="chk-div" className="block text-xs font-semibold text-[#2A2024] mb-1.5">
                  Division *
                </label>
                <select
                  id="chk-div"
                  value={division}
                  onChange={(e) => handleDivisionChange(e.target.value)}
                  className="w-full min-h-[44px] px-3 py-2 bg-white border border-[#E3D9CB] rounded-[3px] text-sm focus:border-[#733F50]"
                >
                  {BANGLADESH_DIVISIONS.map((d) => (
                    <option key={d.name} value={d.name}>
                      {d.name} ({d.nameBn})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="chk-dist" className="block text-xs font-semibold text-[#2A2024] mb-1.5">
                  District *
                </label>
                <select
                  id="chk-dist"
                  value={district}
                  onChange={(e) => handleDistrictChange(e.target.value)}
                  className="w-full min-h-[44px] px-3 py-2 bg-white border border-[#E3D9CB] rounded-[3px] text-sm focus:border-[#733F50]"
                >
                  {selectedDivisionObj.districts.map((dt) => (
                    <option key={dt.name} value={dt.name}>
                      {dt.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="chk-upazila" className="block text-xs font-semibold text-[#2A2024] mb-1.5">
                  Thana / Upazila *
                </label>
                <select
                  id="chk-upazila"
                  value={upazila}
                  onChange={(e) => setUpazila(e.target.value)}
                  className="w-full min-h-[44px] px-3 py-2 bg-white border border-[#E3D9CB] rounded-[3px] text-sm focus:border-[#733F50]"
                >
                  {selectedDistrictObj.upazilas.map((u) => (
                    <option key={u} value={u}>
                      {u}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="chk-addr" className="block text-xs font-semibold text-[#2A2024] mb-1.5">
                House, Road &amp; Area *
              </label>
              <input
                id="chk-addr"
                type="text"
                value={addressLine}
                onChange={(e) => setAddressLine(e.target.value)}
                placeholder="e.g. Flat 4B, House 18, Road 6"
                className={`w-full min-h-[44px] px-3.5 py-2 bg-white border rounded-[3px] text-sm focus:outline-none ${
                  errors.addressLine ? 'border-[#ba1a1a]' : 'border-[#E3D9CB] focus:border-[#733F50]'
                }`}
              />
              {errors.addressLine && (
                <p className="mt-1 text-xs text-[#ba1a1a] flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" /> {errors.addressLine}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="chk-notes" className="block text-xs font-semibold text-[#2A2024] mb-1.5">
                Delivery Notes (optional)
              </label>
              <input
                id="chk-notes"
                type="text"
                value={deliveryNotes}
                onChange={(e) => setDeliveryNotes(e.target.value)}
                placeholder="e.g. Call before arriving, gift wrap note"
                className="w-full min-h-[44px] px-3.5 py-2 bg-white border border-[#E3D9CB] rounded-[3px] text-sm focus:border-[#733F50] focus:outline-none"
              />
            </div>

            {/* Delivery Method Info Banner */}
            <div className="p-3.5 bg-white border border-[#E3D9CB] rounded-[3px] flex items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2.5">
                <Truck className="w-4 h-4 text-[#526B59] shrink-0" />
                <div>
                  <p className="font-semibold text-[#2A2024]">
                    {estimate.zone === 'inside-dhaka' ? 'Inside Dhaka Courier' : 'Outside Dhaka Nationwide Courier'}
                  </p>
                  <p className="text-[#5C4E53]">Estimated delivery: {estimate.eta}</p>
                </div>
              </div>
              <span className="font-semibold tabular-nums text-[#2A2024]">
                {deliveryFee === 0 ? 'FREE' : formatBDT(deliveryFee)}
              </span>
            </div>
          </section>

          {/* 3. Payment Method */}
          <section className="bg-[#FAF6F0] border border-[#E3D9CB] rounded-[4px] p-5 sm:p-6 space-y-4">
            <h2 className="font-editorial text-2xl text-[#2A2024]">03. Payment Method</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                {
                  id: 'cod' as PaymentMethod,
                  title: 'Cash on Delivery (COD)',
                  subtitle: 'Pay in cash upon receiving your parcel',
                  dotColor: '#526B59',
                },
                {
                  id: 'bkash' as PaymentMethod,
                  title: 'bKash Payment',
                  subtitle: 'Instant mobile wallet transfer',
                  dotColor: '#E2136E',
                },
                {
                  id: 'nagad' as PaymentMethod,
                  title: 'Nagad Payment',
                  subtitle: 'Fast mobile wallet transfer',
                  dotColor: '#F26522',
                },
                {
                  id: 'card' as PaymentMethod,
                  title: 'Visa / Mastercard',
                  subtitle: 'Debit or credit card at gateway',
                  dotColor: '#314B70',
                },
              ].map((method) => {
                const selected = paymentMethod === method.id;
                return (
                  <button
                    key={method.id}
                    type="button"
                    onClick={() => setPaymentMethod(method.id)}
                    aria-pressed={selected}
                    className={`p-4 text-left rounded-[3px] border transition-all ${
                      selected
                        ? 'border-[#733F50] ring-1 ring-[#733F50] bg-white'
                        : 'border-[#E3D9CB] bg-white/70 hover:border-[#B89563]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#2A2024]">
                        <span
                          className="w-2.5 h-2.5 rounded-[2px]"
                          style={{ backgroundColor: method.dotColor }}
                        />
                        {method.title}
                      </span>
                      {selected && <Check className="w-4 h-4 text-[#733F50]" />}
                    </div>
                    <p className="text-xs text-[#5C4E53] mt-1">{method.subtitle}</p>
                  </button>
                );
              })}
            </div>

            {/* bKash / Nagad Merchant Instructions */}
            {(paymentMethod === 'bkash' || paymentMethod === 'nagad') && (
              <div className="p-4 bg-white border border-[#E3D9CB] rounded-[3px] space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#733F50]">
                  {paymentMethod === 'bkash' ? 'bKash' : 'Nagad'} Merchant Instructions
                </p>
                <ol className="text-xs text-[#5C4E53] space-y-1 list-decimal list-inside">
                  <li>
                    Open your {paymentMethod === 'bkash' ? 'bKash' : 'Nagad'} app and select <strong>Payment</strong> (or Send Money).
                  </li>
                  <li>
                    Enter Bindle Merchant Number: <strong className="text-[#2A2024] tabular-nums">01711-002450</strong>
                  </li>
                  <li>
                    Enter exact payable amount: <strong className="text-[#733F50] tabular-nums">{formatBDT(total)}</strong>
                  </li>
                  <li>Paste the 10-character Transaction ID (TrxID) below to verify your order.</li>
                </ol>
                <div>
                  <label htmlFor="chk-trx" className="block text-xs font-semibold text-[#2A2024] mb-1">
                    Transaction ID (TrxID) *
                  </label>
                  <input
                    id="chk-trx"
                    type="text"
                    value={trxId}
                    onChange={(e) => setTrxId(e.target.value)}
                    placeholder="e.g. BGD9K24L81"
                    className={`w-full min-h-[42px] px-3.5 py-2 bg-[#FAF6F0] border rounded-[3px] text-sm uppercase focus:outline-none ${
                      errors.trxId ? 'border-[#ba1a1a]' : 'border-[#E3D9CB] focus:border-[#733F50]'
                    }`}
                  />
                  {errors.trxId && (
                    <p className="mt-1 text-xs text-[#ba1a1a] flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" /> {errors.trxId}
                    </p>
                  )}
                </div>
              </div>
            )}
          </section>
        </div>

        {/* Right: Order Summary */}
        <div className="lg:col-span-5">
          <div className="sticky top-24 bg-[#FAF6F0] border border-[#E3D9CB] rounded-[4px] p-6 space-y-5">
            <h2 className="font-editorial text-2xl text-[#2A2024]">Order Summary</h2>

            <ul className="divide-y divide-[#E3D9CB]">
              {detailed.map(({ product, colorway, quantity }) => (
                <li key={`${product.id}-${colorway.id}`} className="py-3 first:pt-0 flex items-center gap-3">
                  <div className="w-14 h-16 rounded-[2px] overflow-hidden border border-[#E3D9CB] shrink-0">
                    {product.image && product.colorways[0].id === colorway.id ? (
                      <img src={product.image} alt={product.name} referrerPolicy="no-referrer" className="w-full h-full object-cover object-top" />
                    ) : (
                      <SareeWeaveVisual hex={colorway.hex} borderHex={colorway.borderHex} weaveStyle={product.weaveStyle} />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-editorial text-sm font-medium text-[#2A2024] truncate">{product.name}</p>
                    <p className="text-xs text-[#5C4E53]">
                      {colorway.name} · Qty {quantity}
                    </p>
                  </div>
                  <span className="text-sm font-semibold tabular-nums text-[#2A2024]">
                    {formatBDT(product.price * quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="space-y-2 text-sm border-t border-[#E3D9CB] pt-4">
              <div className="flex justify-between text-[#5C4E53]">
                <span>Subtotal</span>
                <span className="tabular-nums text-[#2A2024]">{formatBDT(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[#526B59]">
                  <span>Welcome Discount (BINDLE10)</span>
                  <span className="tabular-nums">-{formatBDT(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#5C4E53]">
                <span>Shipping ({district})</span>
                <span className="tabular-nums text-[#2A2024]">
                  {deliveryFee === 0 ? 'Free' : formatBDT(deliveryFee)}
                </span>
              </div>
              <div className="flex justify-between text-lg font-semibold pt-3 border-t border-[#E3D9CB]">
                <span>Total Payable</span>
                <span className="tabular-nums text-[#733F50]">{formatBDT(total)}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full min-h-[48px] px-6 py-3 bg-[#733F50] hover:bg-[#582939] disabled:opacity-60 text-[#F5EFE6] text-xs font-semibold uppercase tracking-[0.08em] rounded-[3px] transition-colors"
            >
              {submitting ? 'Confirming Order...' : `Place Order · ${formatBDT(total)}`}
            </button>

            <p className="text-xs text-[#5C4E53] flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#526B59] shrink-0" />
              COD confidence: inspect parcel seal at doorstep; 7-day easy exchange included.
            </p>
          </div>
        </div>
      </form>
    </div>
  );
};
