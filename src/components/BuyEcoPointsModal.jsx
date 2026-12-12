import React, { useState } from 'react';

const POINT_PACKS = [
  {
    id: 'pack_starter',
    name: 'Starter Pack',
    points: 50,
    price: 50,
    bonusPoints: 0,
    ridesCovered: 2,
    badge: null,
    desc: 'Perfect for quick campus commutes (2 free rides)'
  },
  {
    id: 'pack_value',
    name: 'Commuter Value Pack',
    points: 120,
    price: 100,
    bonusPoints: 20,
    ridesCovered: 5,
    badge: 'MOST POPULAR',
    desc: 'Includes +20 FREE bonus points! Covers ~5 campus rides'
  },
  {
    id: 'pack_semester',
    name: 'Semester Green Pass',
    points: 300,
    price: 220,
    bonusPoints: 80,
    ridesCovered: 12,
    badge: 'BEST VALUE',
    desc: 'Massive +80 FREE bonus points! Maximum savings'
  }
];

const PAYMENT_METHODS = [
  { id: 'upi', name: 'UPI (GPay / PhonePe / Paytm / QR)', icon: 'qr_code_scanner', desc: 'Instant 0% fee zero-touch pay' },
  { id: 'campus_card', name: 'University Student ID / Campus Cash', icon: 'badge', desc: 'Deducted from student meal/flex card' },
  { id: 'card', name: 'Debit / Credit Card (Visa, RuPay, MC)', icon: 'credit_card', desc: 'Secure 256-bit encrypted checkout' },
  { id: 'netbanking', name: 'Net Banking', icon: 'account_balance', desc: 'All major institutional banks' }
];

export default function BuyEcoPointsModal({
  isOpen,
  onClose,
  user,
  onPurchasePoints,
  onOpenAuth,
  onOpenRedeemFreeRide,
  initialPackId = 'pack_value'
}) {
  const [selectedPackId, setSelectedPackId] = useState(initialPackId);
  const [customPoints, setCustomPoints] = useState(150);
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [upiId, setUpiId] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [purchaseReceipt, setPurchaseReceipt] = useState(null);

  if (!isOpen) return null;

  const isCustom = selectedPackId === 'pack_custom';
  const activePack = POINT_PACKS.find(p => p.id === selectedPackId);
  const totalPoints = isCustom ? Math.max(50, Number(customPoints) || 50) : (activePack?.points || 120);
  const totalPrice = isCustom ? totalPoints : (activePack?.price || 100);
  const ridesUnlocked = Math.floor(totalPoints / 25);

  const handlePay = async () => {
    if (!user) {
      onClose();
      onOpenAuth && onOpenAuth();
      return;
    }

    setIsProcessing(true);
    try {
      const packName = isCustom ? `Custom Pack (${totalPoints} Points)` : activePack.name;
      const methodName = PAYMENT_METHODS.find(m => m.id === paymentMethod)?.name || 'UPI';
      
      const result = await onPurchasePoints({
        userId: user.id || user.email,
        points: totalPoints,
        amountPaid: totalPrice,
        paymentMethod: methodName,
        packName
      });

      setPurchaseReceipt({
        transactionId: result?.transaction?.id || `TXN_${Date.now().toString().slice(-6)}`,
        points: totalPoints,
        amountPaid: totalPrice,
        method: methodName,
        packName,
        newBalance: (user.ecoCredits || 0) + totalPoints,
        date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
      });
    } catch (err) {
      // Handled by parent toast
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDone = () => {
    setPurchaseReceipt(null);
    onClose();
  };

  const handleDoneAndRedeem = () => {
    setPurchaseReceipt(null);
    onClose();
    if (onOpenRedeemFreeRide) {
      setTimeout(() => onOpenRedeemFreeRide(), 150);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-md overflow-y-auto animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-surface rounded-3xl shadow-2xl border border-surface-container-high overflow-hidden flex flex-col max-h-[92vh] animate-scaleUp text-on-surface my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header with Emerald/Teal Gradient */}
        <div className="bg-gradient-to-r from-emerald-600 via-emerald-700 to-teal-800 text-white p-4 sm:p-5 flex items-center justify-between shadow-md">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center text-2xl shadow-sm backdrop-blur-sm">
              💳
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-headline font-black text-base sm:text-lg">
                  Buy Eco-Points
                </h3>
                <span className="px-2 py-0.2 rounded-full bg-emerald-400/30 text-emerald-100 text-[10px] font-extrabold uppercase tracking-wider border border-emerald-300/40">
                  Paid Top-Up
                </span>
              </div>
              <p className="text-xs text-emerald-100 font-medium">
                Pay to top up Eco-Points & redeem 100% free campus rides
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center bg-white/10 hover:bg-white/25 text-white transition-colors"
          >
            <span className="material-symbols-outlined text-lg">close</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-5 overflow-y-auto space-y-4 flex-1">
          
          {/* SUCCESS RECEIPT STATE */}
          {purchaseReceipt ? (
            <div className="py-5 text-center space-y-4 animate-scaleUp">
              <div className="w-16 h-16 rounded-3xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto shadow-inner">
                <span className="material-symbols-outlined text-4xl font-bold">verified</span>
              </div>

              <div>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold uppercase tracking-wide">
                  Payment Successful
                </span>
                <h4 className="font-headline font-black text-2xl text-on-surface mt-1">
                  +{purchaseReceipt.points} Eco-Points Credited!
                </h4>
                <p className="text-xs text-secondary max-w-sm mx-auto mt-1">
                  You successfully paid <strong>₹{purchaseReceipt.amountPaid}</strong> via {purchaseReceipt.method}. Your campus wallet has been topped up.
                </p>
              </div>

              {/* Receipt Summary Card */}
              <div className="bg-surface-container-low p-4 rounded-2xl border border-surface-container text-left space-y-2.5 max-w-md mx-auto text-xs">
                <div className="flex items-center justify-between pb-2 border-b border-surface-container text-secondary">
                  <span>Transaction ID:</span>
                  <span className="font-mono font-bold text-on-surface">{purchaseReceipt.transactionId}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-secondary">Package Purchased:</span>
                  <span className="font-bold text-on-surface">{purchaseReceipt.packName}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-secondary">Amount Paid:</span>
                  <span className="font-headline font-black text-sm text-primary">₹{purchaseReceipt.amountPaid}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-secondary">Points Added:</span>
                  <span className="font-headline font-bold text-emerald-700">+{purchaseReceipt.points} 🌱</span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-surface-container">
                  <span className="font-semibold text-on-surface">New Total Wallet Balance:</span>
                  <span className="font-headline font-black text-base text-emerald-800">
                    {purchaseReceipt.newBalance} Credits
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <button
                  onClick={handleDone}
                  className="py-3 px-4 bg-surface-container hover:bg-surface-container-high text-on-surface font-headline font-bold text-xs rounded-xl transition-all"
                >
                  Close Receipt
                </button>
                <button
                  onClick={handleDoneAndRedeem}
                  className="py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-headline font-bold text-xs rounded-xl shadow-lg shadow-emerald-600/25 transition-all flex items-center justify-center gap-1.5"
                >
                  <span className="material-symbols-outlined text-base">confirmation_number</span>
                  <span>Redeem Free Ride Now</span>
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Current Balance Bar */}
              <div className="flex items-center justify-between p-3 rounded-2xl bg-surface-container-low border border-surface-container text-xs">
                <div className="flex items-center gap-2">
                  <span className="text-lg">🌱</span>
                  <div>
                    <span className="text-secondary text-[10px] uppercase font-bold block">Current Campus Balance</span>
                    <span className="font-headline font-extrabold text-sm text-emerald-800">
                      {user ? `${user.ecoCredits ?? 0} Eco-Points` : 'Not Signed In (0 Points)'}
                    </span>
                  </div>
                </div>
                <span className="text-[11px] font-semibold text-secondary">
                  Rate: <strong>25 pts = 1 Free Ride</strong>
                </span>
              </div>

              {/* 1. Select Package */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-[11px] font-headline font-bold uppercase tracking-wider text-secondary">
                    1. Choose Eco-Points Package
                  </label>
                  <span className="text-[10px] text-emerald-700 font-bold">1 Point = ₹1 (Discounts on bigger packs)</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {POINT_PACKS.map(pack => {
                    const isSelected = selectedPackId === pack.id;
                    return (
                      <div
                        key={pack.id}
                        onClick={() => setSelectedPackId(pack.id)}
                        className={`p-3 rounded-2xl border-2 transition-all cursor-pointer relative flex flex-col justify-between ${
                          isSelected
                            ? 'border-emerald-600 bg-emerald-50/60 shadow-sm'
                            : 'border-surface-container-high bg-surface-container-lowest hover:border-emerald-300'
                        }`}
                      >
                        {pack.badge && (
                          <span className="absolute -top-2 right-2 px-1.5 py-0.2 bg-emerald-600 text-white text-[9px] font-black rounded-full uppercase tracking-wider shadow-xs">
                            {pack.badge}
                          </span>
                        )}
                        <div>
                          <div className="font-headline font-bold text-xs text-on-surface">
                            {pack.name}
                          </div>
                          <div className="flex items-baseline gap-1 mt-1">
                            <span className="font-headline font-black text-lg text-emerald-800">
                              {pack.points}
                            </span>
                            <span className="text-xs font-bold text-emerald-700">Points</span>
                          </div>
                          {pack.bonusPoints > 0 && (
                            <span className="text-[10px] text-emerald-600 font-extrabold block">
                              +{pack.bonusPoints} Free Bonus Points!
                            </span>
                          )}
                          <p className="text-[10px] text-secondary mt-1 leading-tight">
                            {pack.desc}
                          </p>
                        </div>

                        <div className="mt-2.5 pt-2 border-t border-surface-container flex items-center justify-between">
                          <span className="font-headline font-black text-sm text-primary">
                            ₹{pack.price}
                          </span>
                          <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100 px-1.5 py-0.5 rounded">
                            {pack.ridesCovered} Rides
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Custom Amount Option */}
                <div
                  onClick={() => setSelectedPackId('pack_custom')}
                  className={`p-3 rounded-2xl border-2 transition-all cursor-pointer ${
                    isCustom
                      ? 'border-emerald-600 bg-emerald-50/60 shadow-sm'
                      : 'border-surface-container-high bg-surface-container-lowest hover:border-emerald-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-sm text-primary">tune</span>
                      <span className="font-headline font-bold text-xs">Custom Points Top-up</span>
                    </div>
                    <span className="text-xs font-headline font-black text-primary">₹{customPoints}</span>
                  </div>
                  {isCustom && (
                    <div className="mt-2.5 pt-2 border-t border-surface-container space-y-1.5" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center gap-3">
                        <input
                          type="range"
                          min="50"
                          max="1000"
                          step="25"
                          value={customPoints}
                          onChange={(e) => setCustomPoints(Number(e.target.value))}
                          className="flex-1 accent-emerald-600 h-2 bg-surface-container rounded-lg cursor-pointer"
                        />
                        <span className="font-headline font-black text-xs min-w-[60px] text-right text-emerald-800">
                          {customPoints} pts
                        </span>
                      </div>
                      <div className="flex justify-between text-[10px] text-secondary">
                        <span>Min ₹50 (50 pts)</span>
                        <span>Unlocks {Math.floor(customPoints / 25)} Free Campus Rides</span>
                        <span>Max ₹1,000 (1000 pts)</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* 2. Select Payment Method */}
              <div className="space-y-2">
                <label className="text-[11px] font-headline font-bold uppercase tracking-wider text-secondary">
                  2. Select Payment Method
                </label>

                <div className="space-y-1.5">
                  {PAYMENT_METHODS.map(method => {
                    const isSelected = paymentMethod === method.id;
                    return (
                      <div
                        key={method.id}
                        onClick={() => setPaymentMethod(method.id)}
                        className={`p-2.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                          isSelected
                            ? 'border-emerald-600 bg-emerald-50/50 shadow-xs'
                            : 'border-surface-container hover:bg-surface-container-low'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${
                            isSelected ? 'bg-emerald-600 text-white' : 'bg-surface-container text-secondary'
                          }`}>
                            <span className="material-symbols-outlined text-base">{method.icon}</span>
                          </div>
                          <div className="min-w-0">
                            <div className="font-headline font-bold text-xs text-on-surface truncate">
                              {method.name}
                            </div>
                            <div className="text-[10px] text-secondary truncate">
                              {method.desc}
                            </div>
                          </div>
                        </div>
                        <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 ml-2 ${
                          isSelected ? 'border-emerald-600 bg-emerald-600' : 'border-secondary/40'
                        }`}>
                          {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-white"></span>}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* UPI ID Quick Input when UPI is selected */}
              {paymentMethod === 'upi' && (
                <div className="p-3 rounded-2xl bg-surface-container-low border border-surface-container space-y-1.5 animate-fadeIn">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-semibold text-secondary">Your UPI ID or Phone Number</span>
                    <span className="text-[10px] text-emerald-700 font-bold">Verified Instant QR Ready</span>
                  </div>
                  <input
                    type="text"
                    placeholder="e.g. yourname@okhdfcbank or 9876543210@paytm"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    className="w-full bg-surface-container-lowest px-3 py-2 rounded-xl border border-surface-container text-xs font-mono text-on-surface outline-none focus:border-emerald-600"
                  />
                </div>
              )}

              {/* Order Summary & Pay Button */}
              <div className="pt-2 border-t border-surface-container space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-secondary">
                    Total: <strong>{totalPoints} Eco-Points</strong> (~{ridesUnlocked} rides)
                  </span>
                  <div className="text-right">
                    <span className="text-[10px] text-secondary block">Amount to Pay:</span>
                    <span className="font-headline font-black text-lg text-primary">₹{totalPrice}</span>
                  </div>
                </div>

                <button
                  id="btn-confirm-pay-eco-points"
                  onClick={handlePay}
                  disabled={isProcessing}
                  className="w-full py-3.5 px-4 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white font-headline font-extrabold text-sm rounded-2xl shadow-lg shadow-emerald-600/25 transition-all active:scale-98 flex items-center justify-center gap-2"
                >
                  {isProcessing ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                      <span>Processing Payment (₹{totalPrice})...</span>
                    </>
                  ) : (
                    <>
                      <span className="material-symbols-outlined text-lg">payments</span>
                      <span>Pay ₹{totalPrice} & Receive {totalPoints} Points</span>
                    </>
                  )}
                </button>

                <p className="text-[10px] text-center text-secondary">
                  🔒 Guaranteed Safe & Verified · University Campus Green Fund · Points never expire
                </p>
              </div>
            </>
          )}

        </div>

      </div>
    </div>
  );
}
