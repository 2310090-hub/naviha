import React, { useState } from 'react';
import { Check, Package, Search, Truck } from 'lucide-react';
import { OrderRecord, RouteId } from '../types';
import { formatBDT } from '../utils/format';

interface AccountTrackPageProps {
  lastOrder: OrderRecord | null;
  onNavigate: (route: RouteId) => void;
}

export const AccountTrackPage: React.FC<AccountTrackPageProps> = ({ lastOrder, onNavigate }) => {
  const [tab, setTab] = useState<'track' | 'login'>('track');
  const [orderLookup, setOrderLookup] = useState(lastOrder?.orderNumber ?? 'BND-104218');
  const [phoneLookup, setPhoneLookup] = useState(lastOrder?.phone ?? '+880 1712-345678');
  const [tracked, setTracked] = useState(true);
  const [loginPhone, setLoginPhone] = useState('');
  const [signedInUser, setSignedInUser] = useState<string | null>(null);

  const steps = ['Confirmed', 'Weave Inspected', 'Dispatched', 'Delivered'];
  const currentStepIdx = lastOrder ? 1 : 2;

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 sm:py-14 pb-20 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E3D9CB]">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C4E53]">
            Order Status &amp; Member Access
          </p>
          <h1 className="font-editorial text-4xl font-medium text-[#2A2024] mt-1">
            Track Order &amp; Account
          </h1>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setTab('track')}
            className={`px-4 py-2 text-xs font-semibold rounded-[3px] ${
              tab === 'track'
                ? 'bg-[#733F50] text-[#F5EFE6]'
                : 'bg-[#FAF6F0] border border-[#E3D9CB] text-[#2A2024]'
            }`}
          >
            Track Order
          </button>
          <button
            type="button"
            onClick={() => setTab('login')}
            className={`px-4 py-2 text-xs font-semibold rounded-[3px] ${
              tab === 'login'
                ? 'bg-[#733F50] text-[#F5EFE6]'
                : 'bg-[#FAF6F0] border border-[#E3D9CB] text-[#2A2024]'
            }`}
          >
            Sign In / Register
          </button>
        </div>
      </div>

      {tab === 'track' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setTracked(true);
            }}
            className="lg:col-span-5 bg-[#FAF6F0] border border-[#E3D9CB] rounded-[4px] p-6 space-y-4"
          >
            <h2 className="font-editorial text-2xl text-[#2A2024]">Find Your Parcel</h2>
            <div>
              <label htmlFor="trk-id" className="block text-xs font-semibold text-[#2A2024] mb-1.5">
                Order Number
              </label>
              <input
                id="trk-id"
                type="text"
                value={orderLookup}
                onChange={(e) => setOrderLookup(e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2 bg-white border border-[#E3D9CB] rounded-[3px] text-sm uppercase tabular-nums"
              />
            </div>
            <div>
              <label htmlFor="trk-phone" className="block text-xs font-semibold text-[#2A2024] mb-1.5">
                Bangladesh Mobile
              </label>
              <input
                id="trk-phone"
                type="text"
                value={phoneLookup}
                onChange={(e) => setPhoneLookup(e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2 bg-white border border-[#E3D9CB] rounded-[3px] text-sm tabular-nums"
              />
            </div>
            <button
              type="submit"
              className="w-full min-h-[44px] px-5 py-2.5 bg-[#733F50] text-[#F5EFE6] text-xs font-semibold uppercase tracking-[0.08em] rounded-[3px] inline-flex items-center justify-center gap-2"
            >
              <Search className="w-4 h-4" />
              Check Status
            </button>
          </form>

          {tracked && (
            <div className="lg:col-span-7 bg-[#FAF6F0] border border-[#E3D9CB] rounded-[4px] p-6 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E3D9CB]">
                <div>
                  <p className="text-xs text-[#5C4E53] uppercase tracking-[0.1em]">Parcel Status</p>
                  <h3 className="font-editorial text-2xl text-[#2A2024] tabular-nums">{orderLookup}</h3>
                </div>
                <span className="px-3 py-1 bg-[#526B59] text-white text-xs font-semibold rounded-[3px]">
                  {steps[currentStepIdx]}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {steps.map((st, idx) => {
                  const done = idx <= currentStepIdx;
                  return (
                    <div
                      key={st}
                      className={`p-3 rounded-[3px] border ${
                        done
                          ? 'bg-white border-[#526B59] text-[#2A2024]'
                          : 'bg-[#F5EFE6] border-[#E3D9CB] text-[#5C4E53]'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[11px] font-semibold tabular-nums">0{idx + 1}</span>
                        {done && <Check className="w-3.5 h-3.5 text-[#526B59]" />}
                      </div>
                      <p className="text-xs font-semibold">{st}</p>
                    </div>
                  );
                })}
              </div>

              <div className="p-4 bg-white border border-[#E3D9CB] rounded-[3px] flex items-center justify-between text-xs text-[#5C4E53]">
                <span className="inline-flex items-center gap-2">
                  <Truck className="w-4 h-4 text-[#733F50]" />
                  Courier: Bindle Express / Steadfast · {lastOrder?.district ?? 'Dhaka'}
                </span>
                <span className="font-semibold tabular-nums text-[#2A2024]">
                  {lastOrder ? formatBDT(lastOrder.total) : '৳2,950'}
                </span>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="max-w-md bg-[#FAF6F0] border border-[#E3D9CB] rounded-[4px] p-6 space-y-4">
          {signedInUser ? (
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#526B59]">
                Signed In
              </p>
              <h2 className="font-editorial text-2xl text-[#2A2024]">Welcome back, {signedInUser}</h2>
              <p className="text-sm text-[#5C4E53]">
                Your saved wishlist items and Banani delivery preferences are synced in this browser.
              </p>
              <button
                type="button"
                onClick={() => setSignedInUser(null)}
                className="px-4 py-2 border border-[#733F50] text-[#733F50] text-xs font-semibold rounded-[3px]"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (loginPhone.trim()) setSignedInUser(loginPhone.trim());
              }}
              className="space-y-4"
            >
              <h2 className="font-editorial text-2xl text-[#2A2024]">Sign in with Mobile or Email</h2>
              <p className="text-xs text-[#5C4E53]">
                Guest checkout is always available—signing in saves your Banani / District address for faster reorders.
              </p>
              <input
                type="text"
                required
                value={loginPhone}
                onChange={(e) => setLoginPhone(e.target.value)}
                placeholder="+880 1XXX-XXXXXX or email"
                className="w-full min-h-[44px] px-3.5 py-2 bg-white border border-[#E3D9CB] rounded-[3px] text-sm"
              />
              <button
                type="submit"
                className="w-full min-h-[44px] bg-[#733F50] text-[#F5EFE6] text-xs font-semibold uppercase tracking-[0.08em] rounded-[3px]"
              >
                Continue
              </button>
            </form>
          )}
        </div>
      )}

      <div className="pt-4">
        <button
          type="button"
          onClick={() => onNavigate('shop')}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#314B70] hover:underline"
        >
          <Package className="w-4 h-4" />
          Return to Saree Catalogue
        </button>
      </div>
    </div>
  );
};

export const NotFoundPage: React.FC<{ onNavigate: (route: RouteId) => void }> = ({ onNavigate }) => (
  <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-5">
    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#733F50]">404 · Loom Not Found</p>
    <h1 className="font-editorial text-5xl font-medium text-[#2A2024]">This page has draped away.</h1>
    <p className="text-sm text-[#5C4E53]">
      The link may have moved, or that limited weave batch may be archived. Let’s take you back to the boutique.
    </p>
    <div className="flex justify-center gap-3 pt-2">
      <button
        type="button"
        onClick={() => onNavigate('home')}
        className="px-5 py-2.5 bg-[#733F50] text-[#F5EFE6] text-xs font-semibold uppercase tracking-[0.08em] rounded-[3px]"
      >
        Back to Home
      </button>
      <button
        type="button"
        onClick={() => onNavigate('shop')}
        className="px-5 py-2.5 border border-[#733F50] text-[#733F50] text-xs font-semibold uppercase tracking-[0.08em] rounded-[3px]"
      >
        Browse Sarees
      </button>
    </div>
  </div>
);
