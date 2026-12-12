import React, { useState } from 'react';

export default function EcoImpactView({ user, onNavigateView, onOpenRedeemFreeRide, onOpenBuyPoints }) {
  const [commuteDays, setCommuteDays] = useState(4);
  const [distanceMi, setDistanceMi] = useState(6);

  // Carbon calculator logic: approx 0.404 kg CO2 per mile for avg car, split by 2-3 riders
  const weeklyCo2SavedKg = ((distanceMi * 2 * commuteDays * 0.404) * 0.65).toFixed(1);
  const monthlySavingsDollars = (distanceMi * 2 * commuteDays * 4 * 0.45).toFixed(0);

  const purchaseHistory = Array.isArray(user?.purchaseHistory) ? user.purchaseHistory : [];

  return (
    <div className="px-4 py-3 flex flex-col gap-4 pb-24 max-w-xl mx-auto">
      
      {/* Title */}
      <div>
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary-container/20 text-on-primary-container text-xs font-bold uppercase tracking-wider mb-1">
          <span className="material-symbols-outlined text-sm">nest_eco_leaf</span>
          <span>Sustainability Hub</span>
        </div>
        <h2 className="font-headline font-bold text-xl text-on-surface">Campus Carbon Offset & Eco-Points Hub</h2>
        <p className="font-body text-xs text-secondary">
          Track individual emissions prevented and manage your paid Eco-Points commuter wallet.
        </p>
      </div>

      {/* Eco-Points Campus Wallet Card */}
      {user?.role === 'admin' ? (
        <div className="bg-gradient-to-br from-amber-700 via-amber-800 to-orange-900 p-5 rounded-3xl text-white shadow-lg shadow-amber-900/20 relative overflow-hidden">
          <div className="relative z-10 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="p-2 bg-white/15 rounded-xl text-xl backdrop-blur-md">🛡️</span>
                <div>
                  <span className="text-[10px] uppercase font-bold text-amber-200 tracking-wider block">
                    Campus Credit Administration
                  </span>
                  <h3 className="font-headline font-extrabold text-lg">Treasury & Credit Allocator</h3>
                </div>
              </div>
              <span className="px-3 py-1 bg-amber-500/30 backdrop-blur-md rounded-full text-xs font-bold uppercase tracking-wider border border-amber-400/40">
                Admin Role
              </span>
            </div>

            <div className="flex items-baseline gap-2">
              <span className="font-headline font-black text-3xl tracking-tight">
                Allocation Mode
              </span>
              <span className="text-amber-200 font-bold text-xs uppercase tracking-wide">· Spending Restricted</span>
            </div>

            <p className="text-xs text-amber-100 leading-relaxed">
              As a campus administrator, you oversee the university credit pool. Administrators have exclusive authority to assign bonus credits or decrease credits for students and drivers, and cannot spend credits on personal bookings.
            </p>

            <div className="pt-2 border-t border-white/20 flex items-center justify-between">
              <span className="text-xs text-amber-200 font-semibold">
                Manage registered user balances:
              </span>
              <button
                onClick={() => onNavigateView && onNavigateView('admin')}
                className="px-3.5 py-1.5 bg-white text-amber-950 hover:bg-amber-100 font-headline font-bold text-xs rounded-xl shadow transition-all active:scale-95 flex items-center gap-1.5"
              >
                <span className="material-symbols-outlined text-sm">tune</span>
                <span>Open Credit Allocator</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-gradient-to-br from-emerald-600 via-emerald-700 to-teal-800 p-5 rounded-3xl text-white shadow-lg shadow-emerald-700/20 relative overflow-hidden">
          <div className="relative z-10 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="p-2 bg-white/15 rounded-xl text-xl backdrop-blur-md">🌱</span>
                <div>
                  <span className="text-[10px] uppercase font-bold text-emerald-100 tracking-wider block">
                    Official Campus Eco-Wallet
                  </span>
                  <h3 className="font-headline font-extrabold text-lg">My Eco-Points Balance</h3>
                </div>
              </div>
              <span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-bold uppercase tracking-wider">
                {user ? 'Active Student' : 'Guest Mode'}
              </span>
            </div>

            <div className="flex items-baseline gap-2">
              <span className="font-headline font-black text-4xl tracking-tight">
                {user?.ecoCredits ?? 0}
              </span>
              <span className="text-emerald-100 font-bold text-sm">Points Available</span>
            </div>

            <p className="text-xs text-emerald-100 leading-relaxed">
              Eco-Points are a paid campus currency. Pay to top up your points balance via UPI, Card, or Student ID, then spend 25 points per ride for 100% free carpools with zero cash.
            </p>

            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/20 text-xs">
              <div className="bg-white/10 backdrop-blur-sm p-2.5 rounded-xl">
                <span className="text-[10px] text-emerald-200 block font-semibold">Cost to Buy:</span>
                <span className="font-bold">₹1 per Point</span> (Bonus on packs)
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-2.5 rounded-xl">
                <span className="text-[10px] text-emerald-200 block font-semibold">Free Ride Rate:</span>
                <span className="font-bold">25 Points</span> per 100% free ride
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                id="btn-impact-buy-points"
                onClick={() => onOpenBuyPoints && onOpenBuyPoints()}
                className="py-2.5 px-4 bg-white text-emerald-950 hover:bg-emerald-50 font-headline font-black text-xs rounded-xl shadow-md transition-all active:scale-98 flex items-center justify-center gap-1.5"
              >
                <span className="material-symbols-outlined text-base text-emerald-700">payments</span>
                <span>Buy Eco-Points</span>
              </button>
              <button
                id="btn-impact-redeem-free-ride"
                onClick={() => onOpenRedeemFreeRide && onOpenRedeemFreeRide()}
                className="py-2.5 px-4 bg-white/20 hover:bg-white/30 text-white font-headline font-bold text-xs rounded-xl backdrop-blur-sm transition-all active:scale-98 flex items-center justify-center gap-1.5"
              >
                <span className="material-symbols-outlined text-base">confirmation_number</span>
                <span>Redeem Ride</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Points Purchase Store Packages Section */}
      {user?.role !== 'admin' && (
        <div className="bg-surface-container-lowest p-4 rounded-3xl border border-surface-container-high shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-xl">storefront</span>
              <h3 className="font-headline font-bold text-sm text-on-surface">Buy Eco-Points Packages</h3>
            </div>
            <span className="text-[11px] font-bold text-emerald-700">UPI / Card / Student Card</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <div className="p-3 rounded-2xl border border-surface-container bg-surface-container-low flex flex-col justify-between">
              <div>
                <span className="font-headline font-bold text-xs text-on-surface">Starter Pack</span>
                <div className="flex items-baseline gap-1 my-1">
                  <span className="font-headline font-black text-lg text-emerald-800">50</span>
                  <span className="text-xs text-secondary font-bold">Points</span>
                </div>
                <p className="text-[10px] text-secondary">2 Free Campus Rides</p>
              </div>
              <button
                onClick={() => onOpenBuyPoints && onOpenBuyPoints('pack_starter')}
                className="mt-2 w-full py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-headline font-bold text-xs rounded-lg shadow-xs transition-all flex items-center justify-center gap-1"
              >
                <span>Pay ₹50</span>
              </button>
            </div>

            <div className="p-3 rounded-2xl border-2 border-emerald-600 bg-emerald-50/50 flex flex-col justify-between relative">
              <span className="absolute -top-2 right-2 px-1.5 py-0.2 bg-emerald-600 text-white text-[8px] font-black rounded-full uppercase">
                Popular
              </span>
              <div>
                <span className="font-headline font-bold text-xs text-on-surface">Value Pack</span>
                <div className="flex items-baseline gap-1 my-1">
                  <span className="font-headline font-black text-lg text-emerald-800">120</span>
                  <span className="text-xs text-emerald-700 font-bold">+20 Bonus</span>
                </div>
                <p className="text-[10px] text-secondary">~5 Free Campus Rides</p>
              </div>
              <button
                onClick={() => onOpenBuyPoints && onOpenBuyPoints('pack_value')}
                className="mt-2 w-full py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white font-headline font-black text-xs rounded-lg shadow-sm transition-all flex items-center justify-center gap-1"
              >
                <span>Pay ₹100</span>
              </button>
            </div>

            <div className="p-3 rounded-2xl border border-surface-container bg-surface-container-low flex flex-col justify-between">
              <div>
                <span className="font-headline font-bold text-xs text-on-surface">Semester Pass</span>
                <div className="flex items-baseline gap-1 my-1">
                  <span className="font-headline font-black text-lg text-emerald-800">300</span>
                  <span className="text-xs text-emerald-700 font-bold">+80 Bonus</span>
                </div>
                <p className="text-[10px] text-secondary">~12 Free Campus Rides</p>
              </div>
              <button
                onClick={() => onOpenBuyPoints && onOpenBuyPoints('pack_semester')}
                className="mt-2 w-full py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-headline font-bold text-xs rounded-lg shadow-xs transition-all flex items-center justify-center gap-1"
              >
                <span>Pay ₹220</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Points Purchase History Section */}
      {user && purchaseHistory.length > 0 && (
        <div className="bg-surface-container-lowest p-4 rounded-3xl border border-surface-container-high shadow-sm space-y-2.5">
          <div className="flex items-center justify-between">
            <h3 className="font-headline font-bold text-xs sm:text-sm text-on-surface flex items-center gap-1.5">
              <span className="material-symbols-outlined text-primary text-base">receipt_long</span>
              <span>Recent Eco-Points Purchases</span>
            </h3>
            <span className="text-[10px] text-secondary">{purchaseHistory.length} Transaction(s)</span>
          </div>

          <div className="space-y-1.5">
            {purchaseHistory.slice(0, 5).map(txn => (
              <div key={txn.id} className="p-2.5 rounded-xl bg-surface-container-low border border-surface-container flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-on-surface block">{txn.packName}</span>
                  <span className="text-[10px] text-secondary">{txn.formattedDate || txn.date} · via {txn.paymentMethod}</span>
                </div>
                <div className="text-right">
                  <span className="font-headline font-black text-emerald-700 block">+{txn.points} Points</span>
                  <span className="text-[10px] font-semibold text-secondary">Paid ₹{txn.amountPaid}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main Big Stats Grid */}
      <div className="grid grid-cols-2 gap-3">
        
        <div className="bg-surface-container-lowest p-4 rounded-2xl border border-surface-container-high shadow-sm text-center">
          <span className="material-symbols-outlined text-2xl text-primary mb-1">forest</span>
          <div className="font-headline font-black text-2xl text-on-surface">1,842 kg</div>
          <div className="text-[11px] font-bold text-secondary uppercase">CO₂ Prevented Campus-Wide</div>
        </div>

        <div className="bg-surface-container-lowest p-4 rounded-2xl border border-surface-container-high shadow-sm text-center">
          <span className="material-symbols-outlined text-2xl text-primary-container mb-1">payments</span>
          <div className="font-headline font-black text-2xl text-primary">₹2,45,000</div>
          <div className="text-[11px] font-bold text-secondary uppercase">Student Gas Money Saved</div>
        </div>

        <div className="bg-surface-container-lowest p-4 rounded-2xl border border-surface-container-high shadow-sm text-center">
          <span className="material-symbols-outlined text-2xl text-secondary mb-1">commute</span>
          <div className="font-headline font-black text-2xl text-on-surface">2,410+</div>
          <div className="text-[11px] font-bold text-secondary uppercase">Car Trips Eliminated</div>
        </div>

        <div className="bg-surface-container-lowest p-4 rounded-2xl border border-surface-container-high shadow-sm text-center">
          <span className="material-symbols-outlined text-2xl text-amber-500 mb-1">local_gas_station</span>
          <div className="font-headline font-black text-2xl text-on-surface">420 gal</div>
          <div className="text-[11px] font-bold text-secondary uppercase">Gasoline Conserved</div>
        </div>

      </div>

      {/* Interactive Carbon Calculator (PRD 3.7 Add-on) */}
      <div className="bg-surface-container-lowest p-4 rounded-2xl border border-surface-container-high shadow-sm space-y-3">
        <h3 className="font-headline font-bold text-sm text-on-surface flex items-center gap-1.5">
          <span className="material-symbols-outlined text-primary text-base">calculate</span>
          <span>Your Personalized Commute Savings Estimator</span>
        </h3>

        <div className="space-y-2 text-xs">
          <div>
            <div className="flex justify-between mb-1">
              <span className="text-secondary font-medium">Weekly Commute Days:</span>
              <span className="font-bold text-primary">{commuteDays} Days / Week</span>
            </div>
            <input
              type="range"
              min="1"
              max="7"
              value={commuteDays}
              onChange={(e) => setCommuteDays(parseInt(e.target.value))}
              className="w-full accent-primary cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <span className="text-secondary font-medium">One-Way Distance to Campus:</span>
              <span className="font-bold text-primary">{distanceMi} Miles</span>
            </div>
            <input
              type="range"
              min="2"
              max="25"
              value={distanceMi}
              onChange={(e) => setDistanceMi(parseInt(e.target.value))}
              className="w-full accent-primary cursor-pointer"
            />
          </div>
        </div>

        {/* Calculated Result Card */}
        <div className="bg-surface-container-low p-3.5 rounded-xl flex items-center justify-between border border-surface-container text-xs">
          <div>
            <span className="text-secondary text-[11px] block">Estimated Monthly Impact:</span>
            <span className="font-headline font-bold text-primary text-sm">
              🌱 {(weeklyCo2SavedKg * 4).toFixed(1)} kg CO₂ Saved
            </span>
          </div>
          <div className="text-right">
            <span className="text-secondary text-[11px] block">Wallet Savings:</span>
            <span className="font-headline font-extrabold text-on-surface text-sm text-emerald-600">
              +₹{Math.round(distanceMi * 2 * commuteDays * 4 * 12)} / mo
            </span>
          </div>
        </div>
      </div>

      {/* Department Leaderboard */}
      <div className="bg-surface-container-lowest p-4 rounded-2xl border border-surface-container-high shadow-sm space-y-3">
        <h3 className="font-headline font-bold text-sm text-on-surface flex items-center gap-1.5">
          <span className="material-symbols-outlined text-primary text-base">trophy</span>
          <span>Inter-Department Carpool Leaderboard</span>
        </h3>

        <div className="space-y-2 text-xs">
          {[
            { rank: '1', dept: 'Computer Science & Software', co2: '584.2 kg', trips: 412, award: '🥇' },
            { rank: '2', dept: 'Mechanical & Civil Engineering', co2: '419.0 kg', trips: 289, award: '🥈' },
            { rank: '3', dept: 'School of Medicine & BioTech', co2: '320.5 kg', trips: 204, award: '🥉' },
            { rank: '4', dept: 'Undergraduate Humanities', co2: '210.0 kg', trips: 140, award: '' }
          ].map(d => (
            <div key={d.dept} className="flex items-center justify-between p-2 rounded-xl bg-surface-container-low border border-surface-container">
              <div className="flex items-center gap-2">
                <span className="font-bold text-secondary w-4 text-center">{d.rank}</span>
                <span className="font-semibold text-on-surface">{d.dept}</span>
                {d.award && <span className="text-sm">{d.award}</span>}
              </div>
              <span className="font-mono font-bold text-primary text-xs">{d.co2}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
