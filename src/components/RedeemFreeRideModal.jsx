import React, { useState } from 'react';

export default function RedeemFreeRideModal({
  isOpen,
  onClose,
  user,
  rides = [],
  onRedeemRide,
  onNavigateView,
  onOpenAuth,
  onOpenBuyPoints
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [isSubmittingRideId, setIsSubmittingRideId] = useState(null);
  const [successRedemption, setSuccessRedemption] = useState(null);

  if (!isOpen) return null;

  const isUserAdmin = user?.role === 'admin' || user?.email === 'admin@university.edu';
  const userCredits = user?.ecoCredits ?? 0;
  const creditsRequired = 25;
  const hasEnoughCredits = !isUserAdmin && userCredits >= creditsRequired;

  // Filter available rides that have seats left
  const availableRides = rides.filter(r => {
    const hasSeats = (r.availableSeats || 0) > 0;
    if (!hasSeats) return false;
    if (!searchTerm.trim()) return true;
    const term = searchTerm.toLowerCase();
    return (
      (r.pickup || '').toLowerCase().includes(term) ||
      (r.destination || '').toLowerCase().includes(term) ||
      (r.driver?.name || '').toLowerCase().includes(term) ||
      (r.departureTime || '').toLowerCase().includes(term)
    );
  });

  const handleRedeem = async (ride) => {
    if (!user) {
      onClose();
      onOpenAuth && onOpenAuth();
      return;
    }
    if (!hasEnoughCredits) return;

    setIsSubmittingRideId(ride.id);
    try {
      await onRedeemRide(ride);
      setSuccessRedemption({
        ride,
        previousCredits: userCredits,
        newCredits: userCredits - creditsRequired
      });
    } catch (err) {
      // Error toasted by parent handler
    } finally {
      setIsSubmittingRideId(null);
    }
  };

  const handleDone = () => {
    setSuccessRedemption(null);
    onClose();
    if (onNavigateView) onNavigateView('my-rides');
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-md overflow-y-auto animate-fadeIn"
      onClick={onClose}
    >
      <div 
        className="w-full max-w-lg bg-surface rounded-3xl shadow-2xl border border-surface-container-high/80 overflow-hidden flex flex-col max-h-[90vh] animate-scaleUp text-on-surface my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header with Emerald Gradient */}
        <div className="bg-gradient-to-r from-emerald-600 to-teal-700 text-white p-4 sm:p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center text-xl shadow-sm backdrop-blur-sm">
              🌱
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="font-headline font-black text-base sm:text-lg">
                  Redeem for Free Ride
                </h3>
                <span className="px-2 py-0.2 rounded-full bg-white/25 text-white text-[10px] font-extrabold uppercase tracking-wider">
                  Zero Cash
                </span>
              </div>
              <p className="text-xs text-emerald-100 font-medium">
                Spend 25 Eco-Credits for a 100% free campus carpool trip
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

        {/* Modal Content Body */}
        <div className="p-4 sm:p-5 overflow-y-auto space-y-4 flex-1">
          
          {/* Case 1: Success State */}
          {successRedemption ? (
            <div className="py-6 text-center space-y-4 animate-scaleUp">
              <div className="w-16 h-16 rounded-3xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto shadow-inner">
                <span className="material-symbols-outlined text-3xl font-bold">check_circle</span>
              </div>

              <div>
                <h4 className="font-headline font-black text-xl text-on-surface">
                  Free Ride Ticket Redeemed!
                </h4>
                <p className="text-xs text-secondary max-w-sm mx-auto mt-1">
                  You successfully used <strong>25 Eco-Credits</strong> to book your seat. Zero cash required.
                </p>
              </div>

              {/* Ride Summary Card */}
              <div className="bg-surface-container-low p-4 rounded-2xl border border-surface-container text-left space-y-2 max-w-md mx-auto">
                <div className="flex items-center justify-between text-xs pb-1 border-b border-surface-container">
                  <span className="font-bold text-on-surface">Route Summary</span>
                  <span className="text-emerald-700 font-extrabold">Paid: 25 🌱 Credits</span>
                </div>
                <div className="text-xs font-semibold text-on-surface">
                  {successRedemption.ride.pickup} ➔ {successRedemption.ride.destination}
                </div>
                <div className="flex items-center justify-between text-[11px] text-secondary">
                  <span>Driver: {successRedemption.ride.driver?.name}</span>
                  <span className="font-bold text-on-surface">{successRedemption.ride.departureTime}</span>
                </div>
              </div>

              {/* Credits Balance Updated */}
              <div className="p-3 bg-emerald-50 rounded-2xl border border-emerald-200 inline-flex items-center gap-3 text-xs text-emerald-900">
                <span>🌱 Wallet Updated:</span>
                <span className="font-bold line-through text-emerald-600">{successRedemption.previousCredits} Credits</span>
                <span className="font-black text-emerald-800 text-sm">{successRedemption.newCredits} Credits Available</span>
              </div>

              <div className="pt-2">
                <button
                  id="btn-redeem-view-my-rides"
                  onClick={handleDone}
                  className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-headline font-bold text-xs rounded-xl shadow-lg shadow-emerald-600/25 transition-all active:scale-98 flex items-center justify-center gap-2"
                >
                  <span className="material-symbols-outlined text-base">directions_car</span>
                  <span>View in My Campus Rides</span>
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Balance & Redemption Rate Card */}
              <div className="p-3.5 sm:p-4 rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50/50 border border-emerald-200 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">🌱</span>
                    <span className="text-xs font-bold text-emerald-900">Your Eco-Credits Balance:</span>
                  </div>
                  <span className="font-headline font-extrabold text-base text-emerald-800">
                    {user ? `${userCredits} Credits` : 'Not Signed In'}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 pt-1 text-center">
                  <div className="bg-white/80 p-2 rounded-xl border border-emerald-100">
                    <span className="text-[10px] text-secondary block font-semibold">Cost per Ride</span>
                    <span className="font-headline font-black text-xs text-emerald-800">25 Credits</span>
                  </div>
                  <div className="bg-white/80 p-2 rounded-xl border border-emerald-100">
                    <span className="text-[10px] text-secondary block font-semibold">Cash Cost</span>
                    <span className="font-headline font-black text-xs text-emerald-800">₹0 (100% Free)</span>
                  </div>
                  <div className="bg-white/80 p-2 rounded-xl border border-emerald-100">
                    <span className="text-[10px] text-secondary block font-semibold">Balance After</span>
                    <span className="font-headline font-black text-xs text-emerald-800">
                      {user ? Math.max(0, userCredits - creditsRequired) : 95} Credits
                    </span>
                  </div>
                </div>
              </div>

              {/* Guest / Not Signed In Notice */}
              {!user && (
                <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl text-xs space-y-2.5">
                  <div className="flex items-center gap-2 text-amber-900 font-bold">
                    <span className="material-symbols-outlined text-base text-amber-600">login</span>
                    <span>Sign In Required to Redeem</span>
                  </div>
                  <p className="text-[11px] text-amber-800 leading-relaxed">
                    Sign in with your university account to access your campus credits balance and redeem 100% free carpool rides.
                  </p>
                  <button
                    onClick={() => {
                      onClose();
                      onOpenAuth && onOpenAuth();
                    }}
                    className="w-full py-2.5 bg-primary text-on-primary font-headline font-bold text-xs rounded-xl shadow transition-all active:scale-98"
                  >
                    Sign In to Redeem Free Ride
                  </button>
                </div>
              )}

              {/* Admin Notice */}
              {isUserAdmin && (
                <div className="p-3.5 bg-amber-50 border border-amber-300 rounded-2xl text-xs flex items-start gap-2.5 text-amber-900">
                  <span className="material-symbols-outlined text-amber-600 text-lg flex-shrink-0 mt-0.5">shield_person</span>
                  <div>
                    <span className="font-bold block">Administrator Allocator Notice</span>
                    <span className="text-[11px] text-amber-800">
                      Campus administrators oversee and allocate university credits. Personal free ride redemptions are reserved for students and campus drivers.
                    </span>
                  </div>
                </div>
              )}

              {/* Insufficient Points Notice with direct Buy Points action */}
              {user && !isUserAdmin && !hasEnoughCredits && (
                <div className="p-4 bg-emerald-50/80 border border-emerald-300 rounded-2xl text-xs space-y-3">
                  <div className="flex items-center gap-2 text-emerald-950 font-bold">
                    <span className="material-symbols-outlined text-base text-emerald-700">payments</span>
                    <span>Top Up Needed ({userCredits} / {creditsRequired} Eco-Points)</span>
                  </div>
                  <p className="text-[11px] text-emerald-900 leading-relaxed">
                    You currently have <strong>{userCredits} Eco-Points</strong>. You need 25 points to redeem this free ride. Pay to top up your Eco-Points wallet (Starter Pack starts at only <strong>₹50 for 50 points</strong>) and unlock your ride immediately!
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => {
                        onClose();
                        if (onOpenBuyPoints) onOpenBuyPoints();
                      }}
                      className="py-2.5 px-3 bg-emerald-600 hover:bg-emerald-700 text-white font-headline font-bold text-xs rounded-xl shadow-md transition-all active:scale-98 flex items-center justify-center gap-1.5"
                    >
                      <span className="material-symbols-outlined text-sm">payments</span>
                      <span>Buy Eco-Points (₹50)</span>
                    </button>
                    <button
                      onClick={() => {
                        onClose();
                        if (onNavigateView) onNavigateView('find');
                      }}
                      className="py-2.5 px-3 bg-surface-container hover:bg-surface-container-high text-on-surface font-headline font-semibold text-xs rounded-xl transition-all flex items-center justify-center"
                    >
                      <span>Pay with Cash Split</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Eligible Student Flow: Select an available ride to redeem */}
              {user && !isUserAdmin && hasEnoughCredits && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-[11px] font-headline font-bold uppercase tracking-wider text-secondary">
                      Select Carpool Route to Redeem:
                    </label>
                    <span className="text-[10px] text-emerald-700 font-bold">
                      {availableRides.length} Active Ride(s)
                    </span>
                  </div>

                  {/* Search / Filter Input */}
                  <div className="flex items-center gap-2 bg-surface-container-low px-3 py-2 rounded-xl border border-surface-container">
                    <span className="material-symbols-outlined text-secondary text-base">search</span>
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      placeholder="Filter by pickup, destination, or driver..."
                      className="bg-transparent border-0 outline-none text-xs text-on-surface placeholder:text-outline w-full font-medium"
                    />
                    {searchTerm && (
                      <button onClick={() => setSearchTerm('')} className="text-secondary hover:text-on-surface">
                        <span className="material-symbols-outlined text-sm">close</span>
                      </button>
                    )}
                  </div>

                  {/* Rides List */}
                  <div className="space-y-2.5 max-h-[42vh] overflow-y-auto pr-0.5">
                    {availableRides.length === 0 ? (
                      <div className="p-6 bg-surface-container-low rounded-2xl border border-surface-container text-center space-y-2">
                        <span className="material-symbols-outlined text-3xl text-secondary">commute</span>
                        <p className="text-xs text-secondary">No matching carpools with available seats found right now.</p>
                        <button
                          onClick={() => {
                            onClose();
                            if (onNavigateView) onNavigateView('find');
                          }}
                          className="px-3.5 py-1.5 bg-primary text-on-primary text-xs font-bold rounded-xl"
                        >
                          Browse All Carpools
                        </button>
                      </div>
                    ) : (
                      availableRides.map(ride => {
                        const isSubmitting = isSubmittingRideId === ride.id;
                        return (
                          <div
                            key={ride.id}
                            className="bg-surface-container-lowest p-3.5 rounded-2xl border border-surface-container-high hover:border-emerald-300 transition-all shadow-xs flex flex-col gap-2.5"
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <img
                                  src={ride.driver?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80'}
                                  alt=""
                                  className="w-8 h-8 rounded-full object-cover ring-1 ring-surface-container-highest"
                                />
                                <div>
                                  <div className="font-headline font-bold text-xs text-on-surface flex items-center gap-1.5">
                                    <span>{ride.driver?.name}</span>
                                    <span className="text-[10px] text-secondary">★ {ride.driver?.rating || '5.0'}</span>
                                  </div>
                                  <div className="text-[10px] text-secondary">
                                    {ride.vehicleType || 'Campus Carpool'} · {ride.availableSeats} seat(s) left
                                  </div>
                                </div>
                              </div>
                              <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-200 font-headline font-bold text-[10px]">
                                {ride.departureTime}
                              </span>
                            </div>

                            {/* Route */}
                            <div className="bg-surface-container-low p-2 rounded-xl text-[11px] space-y-0.5">
                              <div className="flex items-center gap-1.5 text-on-surface font-semibold truncate">
                                <span className="material-symbols-outlined text-[13px] text-primary">trip_origin</span>
                                <span className="truncate">{ride.pickup}</span>
                              </div>
                              <div className="flex items-center gap-1.5 text-on-surface font-bold truncate">
                                <span className="material-symbols-outlined text-[13px] text-emerald-600">location_on</span>
                                <span className="truncate">{ride.destination}</span>
                              </div>
                            </div>

                            {/* Action Button */}
                            <div className="flex items-center justify-between pt-0.5">
                              <div className="text-[11px] text-emerald-800 font-bold flex items-center gap-1">
                                <span>Regular: ₹{Math.round(ride.pricePerSeat)}</span>
                                <span className="material-symbols-outlined text-xs">arrow_forward</span>
                                <span className="text-emerald-700 bg-emerald-100 px-1.5 py-0.2 rounded font-extrabold">
                                  FREE with Credits
                                </span>
                              </div>

                              <button
                                id={`btn-redeem-ride-${ride.id}`}
                                onClick={() => handleRedeem(ride)}
                                disabled={isSubmitting}
                                className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white font-headline font-bold text-xs shadow-md shadow-emerald-600/20 transition-all flex items-center gap-1.5"
                              >
                                {isSubmitting ? (
                                  <span className="inline-block w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                ) : (
                                  <>
                                    <span className="material-symbols-outlined text-sm">confirmation_number</span>
                                    <span>Redeem (25 🌱)</span>
                                  </>
                                )}
                              </button>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>
              )}
            </>
          )}

        </div>

        {/* Footer */}
        {!successRedemption && (
          <div className="p-3 bg-surface-container-lowest border-t border-surface-container-high/60 flex items-center justify-between text-[11px] text-secondary">
            <span>🌱 1 Free Ride = 25 Verified Eco-Credits</span>
            <button
              onClick={onClose}
              className="font-headline font-semibold hover:text-on-surface"
            >
              Cancel
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
