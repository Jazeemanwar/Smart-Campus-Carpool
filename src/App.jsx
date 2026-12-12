import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import ActiveRideSosModal from './components/ActiveRideSosModal';
import NotificationModal from './components/NotificationModal';
import AuthModal from './components/AuthModal';
import AdminGatekeeperModal from './components/AdminGatekeeperModal';
import RideBookingPaymentModal from './components/RideBookingPaymentModal';
import RedeemFreeRideModal from './components/RedeemFreeRideModal';
import BuyEcoPointsModal from './components/BuyEcoPointsModal';
import PostRideRatingModal from './components/PostRideRatingModal';
import LandingExploreView from './views/LandingExploreView';
import FindRideView from './views/FindRideView';
import PostRideView from './views/PostRideView';
import MyRidesView from './views/MyRidesView';
import ChatView from './views/ChatView';
import ProfileVerifyView from './views/ProfileVerifyView';
import EcoImpactView from './views/EcoImpactView';
import AdminPortalView from './views/AdminPortalView';
import { 
  INITIAL_RIDES, 
  INITIAL_USER_RIDES, 
  INITIAL_WAITING_MEMBERS,
  INITIAL_ADMIN_DATA 
} from './data/campusState';
import { database } from './services/database';

export default function App() {
  const [currentView, setCurrentView] = useState('explore'); // 'explore' | 'find' | 'post' | 'my-rides' | 'chat' | 'profile' | 'impact' | 'admin'
  const [isAdmin, setIsAdmin] = useState(false);
  
  // Persistent Database Authenticated User Session & Real-time User List
  const [currentUser, setCurrentUser] = useState(() => database.getActiveSession());
  const [usersList, setUsersList] = useState(() => database.getUsers());

  // Real-time synchronization of users, announcements, and rides across all devices
  useEffect(() => {
    const unsubscribeUsers = database.subscribe((updatedUsers) => {
      setUsersList(updatedUsers);
      const active = database.getActiveSession();
      if (active) {
        const fresh = updatedUsers.find(u => u.id === active.id || (u.email && u.email.toLowerCase() === (active.email || '').toLowerCase()));
        if (fresh && (fresh.ecoCredits !== active.ecoCredits || fresh.status !== active.status)) {
          const merged = { ...active, ...fresh };
          setCurrentUser(merged);
          database.setActiveSession(merged);
        }
      }
    });
    const unsubscribeAnnouncements = database.subscribeAnnouncements((updatedAnnouncements) => {
      setAnnouncements(updatedAnnouncements);
    });
    const unsubscribeRides = database.subscribeRides(({ rides: updatedRides, waitingMembers: updatedWaiting }) => {
      if (updatedRides && updatedRides.length > 0) {
        setRides(updatedRides);
      }
      if (updatedWaiting && updatedWaiting.length > 0) {
        setWaitingMembers(updatedWaiting);
      }
    });

    const handleUserLogin = (e) => {
      const data = e.detail;
      if (currentUser?.role === 'admin') {
        showToast(`Live Activity: ${data.name} (${data.role}) signed in at ${data.time}`, 'Live User Login');
      }
    };

    const handleUserRegistered = (e) => {
      const data = e.detail;
      if (currentUser?.role === 'admin') {
        showToast(`New Member: ${data.name} (${data.role}) registered!`, 'New Registration');
      }
    };

    const handleNewAnnouncement = (e) => {
      const ann = e.detail;
      showToast(`📢 Announcement: ${ann.title}`, 'Campus Notice');
      setUnreadNotificationsCount(prev => prev + 1);
    };

    const handleNewRide = (e) => {
      const ride = e.detail;
      showToast(`🚗 New Ride: ${ride.pickup} ➔ ${ride.destination} (${ride.departureTime})`, 'Live Ride Available');
    };

    const handleSessionExpired = (e) => {
      setCurrentUser(null);
      setIsAdmin(false);
      showToast('Session expired or account updated. Please sign in again.', 'Notice');
    };

    window.addEventListener('campuscommute:user_login', handleUserLogin);
    window.addEventListener('campuscommute:user_registered', handleUserRegistered);
    window.addEventListener('campuscommute:new_announcement', handleNewAnnouncement);
    window.addEventListener('campuscommute:new_ride', handleNewRide);
    window.addEventListener('campuscommute:session_expired', handleSessionExpired);

    return () => {
      unsubscribeUsers();
      unsubscribeAnnouncements();
      unsubscribeRides();
      window.removeEventListener('campuscommute:user_login', handleUserLogin);
      window.removeEventListener('campuscommute:user_registered', handleUserRegistered);
      window.removeEventListener('campuscommute:new_announcement', handleNewAnnouncement);
      window.removeEventListener('campuscommute:new_ride', handleNewRide);
      window.removeEventListener('campuscommute:session_expired', handleSessionExpired);
    };
  }, [currentUser?.role]);

  const [rides, setRides] = useState(() => database.getRides().length > 0 ? database.getRides() : INITIAL_RIDES);
  const [userRides, setUserRides] = useState(INITIAL_USER_RIDES);
  const [waitingMembers, setWaitingMembers] = useState(() => database.getWaitingMembers().length > 0 ? database.getWaitingMembers() : INITIAL_WAITING_MEMBERS);

  // Announcements & Notifications (Admin -> User broadcast, persistent & real-time)
  const [announcements, setAnnouncements] = useState(() => database.getAnnouncements());
  const [unreadNotificationsCount, setUnreadNotificationsCount] = useState(() => Math.min(2, database.getAnnouncements().length));
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isBannerDismissed, setIsBannerDismissed] = useState(false);

  // Authentication & Gatekeeper Modals
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isAdminGatekeeperOpen, setIsAdminGatekeeperOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState('login');

  // Eco-Credits Ride Booking & Payment Modal State
  const [selectedBookingRide, setSelectedBookingRide] = useState(null);
  const [isBookingPaymentModalOpen, setIsBookingPaymentModalOpen] = useState(false);
  const [isRedeemFreeRideOpen, setIsRedeemFreeRideOpen] = useState(false);
  const [isBuyPointsOpen, setIsBuyPointsOpen] = useState(false);
  const [buyPointsInitialPack, setBuyPointsInitialPack] = useState('pack_value');

  // Post-Ride Rating Modal State (Screen 8)
  const [ratingModalRide, setRatingModalRide] = useState(null);
  const [isRatingModalOpen, setIsRatingModalOpen] = useState(false);

  // Modals & Chat state
  const [isSosOpen, setIsSosOpen] = useState(false);
  const [activeSosRide, setActiveSosRide] = useState(null);
  const [activeChatRide, setActiveChatRide] = useState(null);

  // Search & Filter parameters forwarded across views
  const [searchCriteria, setSearchCriteria] = useState({
    pickup: 'Westwood Commons',
    destination: 'Gate 2 - STEM Quad',
    verifiedOnly: false,
    femaleOnly: false
  });

  // Toast state
  const [toast, setToast] = useState({
    show: false,
    message: 'Seat booked successfully!',
    badge: 'Confirmed'
  });

  const showToast = (message, badge = 'Confirmed') => {
    setToast({ show: true, message, badge });
    setTimeout(() => {
      setToast(prev => ({ ...prev, show: false }));
    }, 3500);
  };

  // Safe Navigation Handler enforcing strict Role-Based Access Control and authentication
  const handleNavigateView = (viewName) => {
    if (viewName === 'admin') {
      if (!currentUser || currentUser.role !== 'admin') {
        showToast('Restricted: Admin access available only to verified administrators.', 'Denied');
        setIsAdminGatekeeperOpen(true);
        return;
      }
      setIsAdmin(true);
      setCurrentView('admin');
    } else if (viewName === 'profile') {
      if (!currentUser) {
        showToast('Profile Access Restricted: Sign in with your university credentials to view your profile.', 'Sign In Required');
        setIsAuthOpen(true);
        return;
      }
      setIsAdmin(false);
      setCurrentView('profile');
    } else if (viewName === 'post') {
      if (!currentUser) {
        showToast('Sign in required to post and offer a carpool ride.', 'Sign In Required');
        setIsAuthOpen(true);
        return;
      }
      setIsAdmin(false);
      setCurrentView('post');
    } else {
      setIsAdmin(false);
      setCurrentView(viewName);
    }
  };

  // When Admin is authenticated via Gatekeeper
  const handleAdminAuthenticated = (adminUser) => {
    setCurrentUser(adminUser);
    setIsAdmin(true);
    setCurrentView('admin');
  };

  // When student or admin signs in or registers via AuthModal
  const handleUserAuthenticated = (user) => {
    setCurrentUser(user);
    if (user.role === 'admin') {
      setIsAdmin(true);
      setCurrentView('admin');
    } else {
      setIsAdmin(false);
      setCurrentView('explore');
    }
  };

  const handleLogout = () => {
    database.logout();
    setCurrentUser(null);
    setIsAdmin(false);
    setCurrentView('explore');
    showToast('Signed out successfully. Now in guest mode.', 'Logged Out');
  };

  // Booking Flow from Landing / Find Ride - opens payment selector modal
  const handleBookSeat = (ride) => {
    if (!currentUser) {
      showToast('Please sign in with your university credentials to reserve a seat.', 'Sign In Required');
      setAuthModalMode('login');
      setIsAuthOpen(true);
      return;
    }

    setSelectedBookingRide(ride);
    setIsBookingPaymentModalOpen(true);
  };

  // Handler to launch dedicated Redeem for Free Ride flow
  const handleOpenRedeemFreeRide = () => {
    if (!currentUser) {
      showToast('Please sign in with your university credentials to redeem your Eco-Credits for a free ride.', 'Sign In Required');
      setAuthModalMode('login');
      setIsAuthOpen(true);
      return;
    }
    if (isAdmin || currentUser.role === 'admin') {
      showToast('Campus administrators allocate and manage credits only. Please sign in as a student to redeem free rides.', 'Admin Allocator');
      return;
    }
    setIsRedeemFreeRideOpen(true);
  };

  // Handler to launch dedicated Buy Eco-Points Paid Checkout flow
  const handleOpenBuyPoints = (packId = 'pack_value') => {
    if (!currentUser) {
      showToast('Please sign in to purchase and top up Eco-Points.', 'Sign In Required');
      setAuthModalMode('login');
      setIsAuthOpen(true);
      return;
    }
    if (isAdmin || currentUser.role === 'admin') {
      showToast('Administrators oversee campus treasury and cannot purchase personal student points.', 'Admin Allocator');
      return;
    }
    setBuyPointsInitialPack(packId || 'pack_value');
    setIsBuyPointsOpen(true);
  };

  // Execution of paid points purchase via server & local database
  const handleConfirmPointsPurchase = async ({ points, amountPaid, paymentMethod, packName }) => {
    try {
      const result = await database.purchaseEcoPoints({
        userId: currentUser?.id,
        points,
        amountPaid,
        paymentMethod,
        packName
      });
      if (result && result.user) {
        const updated = { ...currentUser, ...result.user };
        setCurrentUser(updated);
        database.setActiveSession(updated);
      } else {
        const updated = {
          ...currentUser,
          ecoCredits: (currentUser?.ecoCredits || 0) + points,
          purchaseHistory: [
            {
              id: `TXN_${Date.now().toString().slice(-6)}`,
              packName,
              points,
              amountPaid,
              paymentMethod,
              timestamp: new Date().toISOString()
            },
            ...(currentUser?.purchaseHistory || [])
          ]
        };
        setCurrentUser(updated);
        database.setActiveSession(updated);
      }
      showToast(`🎉 +${points} Eco-Points added! Balance: ${(currentUser?.ecoCredits || 0) + points} 🌱`, 'Eco-Points Added');
      return result;
    } catch (err) {
      showToast(err.message || 'Payment processing failed. Please try again.', 'Payment Error');
      throw err;
    }
  };

  // Execution of booking upon student payment method confirmation
  const handleConfirmBookingPayment = async ({ ride, paymentMethod, creditsPerSeat = 25 }) => {
    let bookedUser = null;
    try {
      const result = await database.bookSeat(ride.id, {
        passengerId: currentUser?.id,
        passengerEmail: currentUser?.email,
        paymentMethod,
        creditsPerSeat
      });

      if (result && result.user) {
        bookedUser = result.user;
      }
    } catch (err) {
      if (err.message && (err.message.includes('Insufficient') || err.message.includes('Admin'))) {
        showToast(err.message, 'Payment Error');
        throw err;
      }
      setRides(prev => prev.map(r => {
        if (r.id === ride.id) {
          return { ...r, availableSeats: Math.max(0, r.availableSeats - 1) };
        }
        return r;
      }));
    }

    // Always guarantee frontend state reflects the new credits if eco_credits was used
    if (paymentMethod === 'eco_credits' && currentUser) {
      const newCredits = bookedUser?.ecoCredits ?? Math.max(0, (currentUser.ecoCredits ?? 120) - creditsPerSeat);
      const updated = { ...currentUser, ...bookedUser, ecoCredits: newCredits };
      setCurrentUser(updated);
      database.setActiveSession(updated);
    } else if (bookedUser && currentUser) {
      setCurrentUser(prev => ({ ...prev, ...bookedUser }));
    }

    // Update ride available seats locally
    setRides(prev => prev.map(r => {
      if (r.id === ride.id) {
        return { ...r, availableSeats: Math.max(0, r.availableSeats - 1) };
      }
      return r;
    }));

    const newBooking = {
      id: `my_ride_${Date.now()}`,
      rideId: ride.id,
      driverName: ride.driver.name,
      driverAvatar: ride.driver.avatar,
      role: 'passenger',
      route: `${ride.pickup} ➔ ${ride.destination}`,
      time: `Today, ${ride.departureTime}`,
      price: paymentMethod === 'eco_credits' ? '0 (Free with 25 🌱 Credits)' : `₹${Math.round(ride.pricePerSeat)}`,
      paymentType: paymentMethod === 'eco_credits' ? 'Eco-Credits (Free Ride)' : 'Cash / Split',
      isFreeRide: paymentMethod === 'eco_credits',
      status: 'CONFIRMED',
      seatsBooked: 1,
      carbonSavedKg: ride.carbonOffsetKg,
      vehicle: `${ride.vehicleType} (${ride.vehiclePlate})`
    };

    setUserRides(prev => [newBooking, ...prev]);
    if (paymentMethod === 'eco_credits') {
      const remCredits = currentUser?.ecoCredits ? currentUser.ecoCredits - creditsPerSeat : 95;
      showToast(`🎉 Free Ride Redeemed! Paid 25 Eco-Credits with driver ${ride.driver.name}. Remaining balance: ${remCredits} 🌱`, 'Free Ride Redeemed');
    } else {
      showToast(`Reserved 1 seat with ${ride.driver.name} for ₹${Math.round(ride.pricePerSeat)}!`, 'Booked');
    }
  };

  // Inspect route on map
  const handleInspectRoute = (route, driver, time) => {
    showToast(`Route mapped: ${route} (${time})`, 'Route');
    setCurrentView('find');
  };

  // Publish new ride from PostRideView
  const handlePublishRide = async (newRide) => {
    try {
      await database.publishRide(newRide);
    } catch {
      setRides(prev => [newRide, ...prev]);
    }
    
    const driverBooking = {
      id: `my_driver_${Date.now()}`,
      rideId: newRide.id,
      driverName: `${currentUser.name} (You)`,
      driverAvatar: currentUser.avatar,
      role: 'driver',
      route: `${newRide.pickup} ➔ ${newRide.destination}`,
      time: `Today, ${newRide.departureTime}`,
      price: `₹${Math.round(newRide.pricePerSeat)}`,
      status: 'CONFIRMED',
      seatsBooked: 0,
      carbonSavedKg: newRide.carbonOffsetKg,
      vehicle: newRide.vehicleType
    };
    setUserRides(prev => [driverBooking, ...prev]);

    showToast(`Published ride to ${newRide.destination}! Student riders notified.`, 'Published');
    setCurrentView('my-rides');
  };

  // Driver accepts a waiting member to pick up (Awards +30 Eco-Credits)
  const handlePickUpMember = async (member) => {
    try {
      await database.acceptWaitingMember(member.id, {
        driverId: currentUser?.id,
        driverEmail: currentUser?.email
      });
      if (currentUser) {
        setCurrentUser(prev => ({ ...prev, ecoCredits: (prev.ecoCredits || 120) + 30 }));
      }
    } catch {
      setWaitingMembers(prev => prev.filter(m => m.id !== member.id));
    }

    // Add confirmed ride to userRides for driver
    const driverPickupBooking = {
      id: `pickup_${Date.now()}`,
      rideId: member.id,
      driverName: `${currentUser?.name || 'You'} (Driver)`,
      driverAvatar: currentUser?.avatar || 'https://lh3.googleusercontent.com/aida-public/AB6AXuBZ3Qu0Pqg2WAXjMZ9cZmvAd0JvDZE-oZUtO0m6t2-ykRGJj_ibeNNwNGodoPRkuT3rB7egsgoeb3DMe0r9wEjKeeOo-0Uy_o05ihBivJjms6ZHOoJ13-m1pju_aiHKPIuqaPbTV7fo4PjAPT50gPPAZ2Vhq6YZINaBuw4bQf8s3w3DVbI3uEbvAVBq_scaXnyaB5KK_koqmU3IZ9u2NVZCwNRUAqFG-ZdwsZwW0xXwn_zXwM4GhCxWxg',
      role: 'driver',
      passengerName: member.passenger.name,
      passengerAvatar: member.passenger.avatar,
      route: `${member.pickup} ➔ ${member.destination}`,
      time: `Today, ${member.desiredTime}`,
      price: `₹${Math.round(member.offeredContribution)}`,
      status: 'CONFIRMED',
      seatsBooked: member.seatsNeeded,
      carbonSavedKg: parseFloat((parseFloat(member.distanceMiles) * 0.404 * 0.85).toFixed(1)),
      vehicle: currentUser?.vehicle?.make ? `${currentUser.vehicle.make} ${currentUser.vehicle.model}` : 'Prius Prime Hybrid'
    };

    setUserRides(prev => [driverPickupBooking, ...prev]);
    showToast(`Picked up ${member.passenger.name}! Earned +30 Eco-Credits 🌱`, 'Rider Confirmed');
    setCurrentView('my-rides');
  };

  // Handle ride status updates (Start Ride, Complete Ride -> Awards +25 Eco-Credits & Opens Rating)
  const handleUpdateRideStatus = async (rideId, newStatus) => {
    setUserRides(userRides.map(r => r.id === rideId ? { ...r, status: newStatus } : r));
    showToast(`Ride status updated to ${newStatus.replace('_', ' ')}`, 'Status');

    if (newStatus === 'COMPLETED') {
      const target = userRides.find(r => r.id === rideId);
      if (target && target.role === 'passenger') {
        setTimeout(() => {
          setRatingModalRide(target);
          setIsRatingModalOpen(true);
        }, 500);
      }

      if (currentUser) {
        try {
          const updated = await database.rewardUserCredits(currentUser.id, 25, 'Ride Completed Incentive');
          if (updated) {
            setCurrentUser(prev => ({ ...prev, ...updated }));
            showToast('🌱 Earned +25 Eco-Credits for completing student trip!', 'Eco-Reward');
          }
        } catch {}
      }
    }
  };

  const handleOpenRatingModal = (ride) => {
    setRatingModalRide(ride);
    setIsRatingModalOpen(true);
  };

  const handleSubmitRating = ({ rideId, rating, tags, note }) => {
    setUserRides(prev => prev.map(r => r.id === rideId ? { ...r, userRating: rating, reviewTags: tags, reviewNote: note } : r));
    showToast(`⭐ Review submitted! Rated ${rating} stars. Thank you for supporting campus sustainability.`, 'Review Recorded');
  };

  // Cancel ride
  const handleCancelRide = (rideId) => {
    setUserRides(userRides.filter(r => r.id !== rideId));
    showToast('Ride reservation cancelled.', 'Cancelled');
  };

  // Trigger SOS modal
  const handleTriggerSos = (ride) => {
    setActiveSosRide(ride);
    setIsSosOpen(true);
  };

  // Open Chat
  const handleOpenChat = (ride) => {
    setActiveChatRide(ride);
    setCurrentView('chat');
  };

  // Broadcast announcement from Admin to Users (Persistent via database)
  const handleBroadcastAnnouncement = (newAnnouncement) => {
    database.broadcastAnnouncement(newAnnouncement);
    setUnreadNotificationsCount(prev => prev + 1);
    setIsBannerDismissed(false);
    showToast('Campus Announcement Broadcasted', `Dispatched to ${newAnnouncement.target}`);
  };

  const latestAnnouncement = announcements.length > 0 ? announcements[0] : null;

  return (
    <div className="bg-surface text-on-surface font-sans min-h-screen flex flex-col">
      
      {/* 1. Top Header with RBAC Admin and User Profiles */}
      <Header
        currentView={currentView}
        setCurrentView={handleNavigateView}
        user={currentUser}
        isAdmin={isAdmin}
        setIsAdmin={setIsAdmin}
        onOpenAuth={() => setIsAuthOpen(true)}
        unreadNotificationsCount={unreadNotificationsCount}
        onToggleNotifications={() => {
          setIsNotificationOpen(true);
          setUnreadNotificationsCount(0);
        }}
        onOpenAdminGatekeeper={() => setIsAdminGatekeeperOpen(true)}
        onOpenBuyPoints={handleOpenBuyPoints}
        onLogout={handleLogout}
      />

      {/* 2. Interactive Toast Notification (Perfect Centered Floating Pill) */}
      <div
        id="bookingToast"
        className={`fixed top-5 sm:top-6 left-1/2 -translate-x-1/2 w-[92%] max-w-md z-[100] transition-all duration-300 flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-slate-900/95 text-white backdrop-blur-xl border border-slate-700/60 shadow-[0_12px_36px_rgba(0,0,0,0.35)] ${
          toast.show ? 'translate-y-0 opacity-100 scale-100 pointer-events-auto' : '-translate-y-12 opacity-0 scale-95 pointer-events-none'
        }`}
      >
        <div className="flex items-center gap-2.5 min-w-0 flex-1">
          <span className={`material-symbols-outlined text-xl flex-shrink-0 ${
            toast.badge === 'Denied' || toast.badge === 'Payment Error' || toast.badge === 'Credit Error'
              ? 'text-rose-400'
              : toast.badge === 'Sign In Required' || toast.badge === 'Admin Allocator' || toast.badge === 'Notice'
              ? 'text-amber-400'
              : 'text-emerald-400'
          }`} style={{ fontVariationSettings: "'FILL' 1" }}>
            {toast.badge === 'Denied' || toast.badge === 'Payment Error' || toast.badge === 'Credit Error'
              ? 'error'
              : toast.badge === 'Sign In Required' || toast.badge === 'Admin Allocator' || toast.badge === 'Notice'
              ? 'info'
              : toast.badge.includes('Credits') || toast.badge.includes('Eco') || toast.badge.includes('Free Ride')
              ? 'energy_savings_leaf'
              : 'check_circle'}
          </span>
          <div className="min-w-0">
            <span className="font-headline font-bold text-xs text-slate-100 block truncate">
              {toast.badge}
            </span>
            <p className="text-[11px] text-slate-300 font-medium leading-tight line-clamp-2" id="toastMessage">
              {toast.message}
            </p>
          </div>
        </div>
        <button
          onClick={() => setToast(prev => ({ ...prev, show: false }))}
          className="p-1 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors flex-shrink-0"
          title="Dismiss"
        >
          <span className="material-symbols-outlined text-base">close</span>
        </button>
      </div>

      {/* 3. Main View Container */}
      <main className="flex-1 w-full max-w-5xl mx-auto pt-16 pb-20 bg-surface">
        
        {/* Live Admin Announcement Broadcast Alert Banner (Shown to Users) */}
        {!isAdmin && latestAnnouncement && !isBannerDismissed && (
          <div className="mx-4 mt-2.5 p-3 bg-primary-container/20 border border-primary-container text-on-surface rounded-2xl flex items-center justify-between gap-3 shadow-sm animate-fadeIn">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="material-symbols-outlined text-primary text-xl flex-shrink-0 animate-bounce">
                campaign
              </span>
              <div className="min-w-0 text-xs">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="font-headline font-bold text-[10px] uppercase bg-primary text-on-primary px-1.5 py-0.2 rounded">
                    Admin Announcement
                  </span>
                  <span className="font-bold text-on-surface truncate">{latestAnnouncement.title}</span>
                </div>
                <span className="text-[10px] text-secondary font-mono">
                  {latestAnnouncement.date} · Target: {latestAnnouncement.target}
                </span>
              </div>
            </div>
            <button
              onClick={() => setIsBannerDismissed(true)}
              className="p-1 hover:bg-surface-container rounded-lg text-secondary hover:text-on-surface transition-colors flex-shrink-0"
              title="Dismiss banner"
            >
              <span className="material-symbols-outlined text-base">close</span>
            </button>
          </div>
        )}

        {/* Role Protected Admin Suite */}
        {(isAdmin || currentView === 'admin') && currentUser?.role === 'admin' ? (
          <AdminPortalView
            users={usersList}
            onShowToast={(msg, badge) => showToast(msg, badge)}
            announcements={announcements}
            onBroadcastAnnouncement={handleBroadcastAnnouncement}
          />
        ) : (
          <>
            {currentView === 'explore' && (
              <LandingExploreView
                rides={rides}
                waitingMembers={waitingMembers}
                announcements={announcements}
                onOpenNotifications={() => {
                  setIsNotificationOpen(true);
                  setUnreadNotificationsCount(0);
                }}
                onBookSeat={handleBookSeat}
                onPickUpMember={handlePickUpMember}
                onInspectRoute={handleInspectRoute}
                currentUser={currentUser}
                onSearch={(criteria) => {
                  setSearchCriteria(criteria);
                  setCurrentView('find');
                }}
                onNavigateView={handleNavigateView}
                onOpenRedeemFreeRide={handleOpenRedeemFreeRide}
                onOpenBuyPoints={handleOpenBuyPoints}
              />
            )}

            {currentView === 'find' && (
              <FindRideView
                rides={rides}
                waitingMembers={waitingMembers}
                onBookSeat={handleBookSeat}
                onPickUpMember={handlePickUpMember}
                currentUser={currentUser}
                initialFilters={searchCriteria}
                onOpenRedeemFreeRide={handleOpenRedeemFreeRide}
                onOpenBuyPoints={handleOpenBuyPoints}
              />
            )}

            {currentView === 'post' && (
              <PostRideView
                user={currentUser}
                onPublishRide={handlePublishRide}
                onOpenAuth={() => setIsAuthOpen(true)}
              />
            )}

            {currentView === 'my-rides' && (
              <MyRidesView
                userRides={userRides}
                onOpenChat={handleOpenChat}
                onTriggerSos={handleTriggerSos}
                onUpdateRideStatus={handleUpdateRideStatus}
                onCancelRide={handleCancelRide}
                onRateRide={handleOpenRatingModal}
              />
            )}

            {currentView === 'chat' && (
              <ChatView
                activeRide={activeChatRide}
                currentUser={currentUser}
                onBack={() => setCurrentView('my-rides')}
              />
            )}

            {currentView === 'profile' && (
              <ProfileVerifyView
                user={currentUser}
                onUpdateUser={(updated) => {
                  setCurrentUser(updated);
                  database.updateUser(updated);
                }}
                onOpenAuth={() => setIsAuthOpen(true)}
                onShowToast={(msg, badge) => showToast(msg, badge)}
              />
            )}

            {currentView === 'impact' && (
              <EcoImpactView
                user={currentUser}
                onNavigateView={handleNavigateView}
                onOpenRedeemFreeRide={handleOpenRedeemFreeRide}
                onOpenBuyPoints={handleOpenBuyPoints}
              />
            )}
          </>
        )}
      </main>

      {/* 4. Fixed Bottom Navigation Bar (Admin tab dynamically hidden for regular students) */}
      <BottomNav
        currentView={currentView}
        setCurrentView={handleNavigateView}
        isAdmin={isAdmin}
        setIsAdmin={setIsAdmin}
        unreadCount={unreadNotificationsCount}
        user={currentUser}
      />

      {/* 5. Modals */}
      <ActiveRideSosModal
        isOpen={isSosOpen}
        onClose={() => setIsSosOpen(false)}
        activeRide={activeSosRide}
      />

      <NotificationModal
        isOpen={isNotificationOpen}
        onClose={() => setIsNotificationOpen(false)}
        announcements={announcements}
        onClearAll={() => database.clearAnnouncements()}
      />

      {/* User Registration & Sign In Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        currentUser={currentUser}
        onUserAuthenticated={handleUserAuthenticated}
        onOpenAdminGatekeeper={() => setIsAdminGatekeeperOpen(true)}
        onShowToast={(msg, badge) => showToast(msg, badge)}
        initialMode={authModalMode}
      />

      {/* Strict Security Admin Gatekeeper Modal */}
      <AdminGatekeeperModal
        isOpen={isAdminGatekeeperOpen}
        onClose={() => setIsAdminGatekeeperOpen(false)}
        onAdminAuthenticated={handleAdminAuthenticated}
        onShowToast={(msg, badge) => showToast(msg, badge)}
        currentUser={currentUser}
      />


      {/* Ride Booking & Eco-Credits Payment Modal */}
      <RideBookingPaymentModal
        isOpen={isBookingPaymentModalOpen}
        onClose={() => {
          setIsBookingPaymentModalOpen(false);
          setSelectedBookingRide(null);
        }}
        ride={selectedBookingRide}
        user={currentUser}
        onConfirmBooking={handleConfirmBookingPayment}
        onOpenBuyPoints={handleOpenBuyPoints}
      />

      {/* Dedicated Redeem for Free Ride Modal */}
      <RedeemFreeRideModal
        isOpen={isRedeemFreeRideOpen}
        onClose={() => setIsRedeemFreeRideOpen(false)}
        user={currentUser}
        rides={rides}
        onRedeemRide={async (ride) => {
          await handleConfirmBookingPayment({
            ride,
            paymentMethod: 'eco_credits',
            creditsPerSeat: 25
          });
        }}
        onNavigateView={handleNavigateView}
        onOpenAuth={() => {
          setAuthModalMode('login');
          setIsAuthOpen(true);
        }}
        onOpenBuyPoints={handleOpenBuyPoints}
      />

      {/* Dedicated Buy Eco-Points Paid Top-Up Modal */}
      <BuyEcoPointsModal
        isOpen={isBuyPointsOpen}
        onClose={() => setIsBuyPointsOpen(false)}
        user={currentUser}
        initialPackId={buyPointsInitialPack}
        onPurchasePoints={handleConfirmPointsPurchase}
        onOpenAuth={() => {
          setAuthModalMode('login');
          setIsAuthOpen(true);
        }}
        onOpenRedeemFreeRide={handleOpenRedeemFreeRide}
      />

      {/* Post-Ride Rating Modal (Screen 8) */}
      <PostRideRatingModal
        isOpen={isRatingModalOpen}
        onClose={() => {
          setIsRatingModalOpen(false);
          setRatingModalRide(null);
        }}
        ride={ratingModalRide}
        onSubmitRating={handleSubmitRating}
      />

    </div>
  );
}
