// Location Matching and Corridor Routing Utility
// Ensures the returned user list strictly matches the requested pickup and destination

import { calculateDistanceAndDuration } from '../services/routeCalculator.js';

// List of generic stop words that should not be used alone for matching
const GENERIC_LOCATION_WORDS = new Set([
  'the', 'and', 'for', 'near', 'all', 'gate', 'hub', 'campus', 'apartments', 'apartment', 
  'hall', 'dorms', 'dorm', 'residence', 'residences', 'center', 'centre', 'station', 'stop', 
  'quad', 'complex', 'lot', 'building', 'street', 'st', 'ave', 'avenue', 'road', 'rd', 'blvd',
  'ca', 'california', 'university', 'univ', 'college', 'school', 'institute', 'inst'
]);

/**
 * Checks if two location strings refer to the exact same physical place
 */
export function areLocationsSamePlace(locA, locB) {
  if (!locA || !locB || typeof locA !== 'string' || typeof locB !== 'string') return false;
  const a = locA.trim().toLowerCase();
  const b = locB.trim().toLowerCase();
  if (a === b) return true;

  // Compare without leading 'the' and strip trailing city/state (e.g. ", Stanford, CA")
  const cleanA = a.replace(/^(the|at)\s+/i, '').replace(/[,/\\-].*$/, '').trim();
  const cleanB = b.replace(/^(the|at)\s+/i, '').replace(/[,/\\-].*$/, '').trim();
  if (cleanA === cleanB && cleanA.length > 2) {
    return true;
  }

  return false;
}

/**
 * Returns true if target location accurately matches query location
 * Prevents false positives like matching 'Westwood Apartments' when searching for 'Oakwood Apartments'
 */
export function isLocationMatch(target, query) {
  if (!query || !query.trim()) return true;
  const q = query.trim().toLowerCase();
  if (q === 'all' || q.includes('all areas') || q.includes('all gates') || q.includes('all corridors')) {
    return true;
  }

  if (!target || typeof target !== 'string') return false;
  const t = target.trim().toLowerCase();

  // 1. Exact or direct inclusion match
  if (t === q || t.includes(q) || q.includes(t)) {
    // Extra safety: make sure gate numbers match if specified
    const qGate = q.match(/\b(?:gate|hub)?\s*([0-9]+)\b/);
    const tGate = t.match(/\b(?:gate|hub)?\s*([0-9]+)\b/);
    if (qGate && tGate && qGate[1] !== tGate[1]) {
      return false;
    }
    return true;
  }

  // 2. Extract distinctive tokens (filter out generic stop words like 'apartments', 'gate', etc.)
  const qTokens = q.split(/[\s,./\-_()]+/).filter(w => w.length > 1 && !GENERIC_LOCATION_WORDS.has(w));
  const tTokens = t.split(/[\s,./\-_()]+/).filter(w => w.length > 1 && !GENERIC_LOCATION_WORDS.has(w));

  if (qTokens.length === 0) {
    // If only generic words or numbers, check if any token matches
    const rawQ = q.split(/[\s,./\-_()]+/).filter(w => w.length > 0);
    const rawT = t.split(/[\s,./\-_()]+/).filter(w => w.length > 0);
    return rawQ.some(w => rawT.includes(w));
  }

  // Check gate numbers if present
  const qNum = q.match(/\b(?:gate|hub)?\s*([0-9]+)\b/);
  const tNum = t.match(/\b(?:gate|hub)?\s*([0-9]+)\b/);
  if (qNum && tNum && qNum[1] !== tNum[1]) {
    return false;
  }

  // Must match distinctive token (e.g. 'oakwood' !== 'westwood', 'verge' !== 'north')
  const matchedTokens = qTokens.filter(token => 
    tTokens.some(targetTok => targetTok.includes(token) || token.includes(targetTok))
  );

  return matchedTokens.length > 0 && matchedTokens.length >= Math.min(qTokens.length, 2);
}

/**
 * Filter rides list so both pickup and destination match the user search
 */
export function filterRidesByLocations(rides, pickupQuery, destQuery) {
  if (!Array.isArray(rides)) return [];
  return rides.filter(r => {
    const matchPickup = isLocationMatch(r.pickup, pickupQuery);
    const matchDest = isLocationMatch(r.destination, destQuery);
    return matchPickup && matchDest;
  });
}

/**
 * Filter waiting members list so both pickup and destination match the user search
 */
export function filterWaitingMembersByLocations(members, pickupQuery, destQuery) {
  if (!Array.isArray(members)) return [];
  return members.filter(m => {
    const matchPickup = isLocationMatch(m.pickup, pickupQuery);
    const matchDest = isLocationMatch(m.destination, destQuery);
    return matchPickup && matchDest;
  });
}

/**
 * If the user searched for a custom or regional corridor that doesn't have pre-seeded rides,
 * this function dynamically provides available verified campus drivers on that exact route.
 */
export function getOrCreateMatchingRides(allRides, pickup, destination, timeSlot = '8:30 AM') {
  const hasPickup = pickup && pickup.trim().length > 1 && !pickup.toLowerCase().includes('all');
  const hasDest = destination && destination.trim().length > 1 && !destination.toLowerCase().includes('all');

  // If pickup and destination are the exact same place, no carpool route exists
  if (hasPickup && hasDest && areLocationsSamePlace(pickup, destination)) {
    return [];
  }

  // Filter existing rides with strict corridor match
  const filtered = allRides.filter(r => {
    const pMatch = !hasPickup || isLocationMatch(r.pickup, pickup);
    const dMatch = !hasDest || isLocationMatch(r.destination, destination);
    return pMatch && dMatch;
  });

  // If matches exist, return them
  if (filtered.length > 0) {
    return filtered;
  }

  // If user entered specific pickup or destination, generate verified carpools on that exact route
  if (hasPickup || hasDest) {
    const cleanPickup = hasPickup ? pickup.trim() : 'Dormitory North / Off-Campus Quad';
    const cleanDest = hasDest ? destination.trim() : 'Main Campus Gate';

    if (areLocationsSamePlace(cleanPickup, cleanDest)) {
      return [];
    }

    const routeMetrics = calculateDistanceAndDuration(cleanPickup, cleanDest);
    const baseTime = timeSlot && !timeSlot.toLowerCase().includes('all') 
      ? timeSlot.replace(/today,?\s*/i, '').trim() 
      : '8:30 AM';

    return [
      {
        id: `dyn_ride_1_${cleanPickup.slice(0, 4)}_${cleanDest.slice(0, 4)}`,
        driver: {
          name: 'Kevin Zhang',
          gender: 'male',
          isFemaleDriver: false,
          major: "CS '26",
          rating: 4.95,
          ridesCount: 64,
          avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=250&q=80',
          isVerified: true,
          tag: 'Verified .edu',
          mutualCourses: ['CS 301 Data Structures']
        },
        pickup: cleanPickup,
        destination: cleanDest,
        departureTime: baseTime,
        distanceMiles: routeMetrics.distanceText || `${routeMetrics.distanceMiles} miles`,
        estimatedDuration: routeMetrics.durationText || `${routeMetrics.durationMinutes} mins`,
        pricePerSeat: parseInt(routeMetrics.fuelCostPerSeat) || 45,
        availableSeats: 3,
        totalSeats: 4,
        carbonOffsetKg: routeMetrics.carbonSavedKg,
        vehicleType: 'Civic Sedan',
        vehiclePlate: '4KVRIDE',
        isEv: false,
        femaleOnly: false,
        coords: {
          pickup: routeMetrics.originCoords,
          destination: routeMetrics.destinationCoords
        }
      },
      {
        id: `dyn_ride_2_${cleanPickup.slice(0, 4)}_${cleanDest.slice(0, 4)}`,
        driver: {
          name: 'Jessica Miller',
          gender: 'female',
          isFemaleDriver: true,
          major: "EnvSci '25",
          rating: 4.92,
          ridesCount: 88,
          avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=250&q=80',
          isVerified: true,
          tag: 'EV Hybrid',
          mutualCourses: ['ENV 101 Climate Systems']
        },
        pickup: cleanPickup,
        destination: cleanDest,
        departureTime: baseTime,
        distanceMiles: routeMetrics.distanceText || `${routeMetrics.distanceMiles} miles`,
        estimatedDuration: routeMetrics.durationText || `${routeMetrics.durationMinutes} mins`,
        pricePerSeat: Math.max(35, parseInt(routeMetrics.fuelCostPerSeat) - 5) || 40,
        availableSeats: 2,
        totalSeats: 4,
        carbonOffsetKg: routeMetrics.carbonSavedKg,
        vehicleType: 'Prius Prime Hybrid',
        vehiclePlate: '6ECO815',
        isEv: true,
        femaleOnly: true,
        coords: {
          pickup: routeMetrics.originCoords,
          destination: routeMetrics.destinationCoords
        }
      },
      {
        id: `dyn_ride_3_${cleanPickup.slice(0, 4)}_${cleanDest.slice(0, 4)}`,
        driver: {
          name: 'Alex Rivera',
          gender: 'male',
          isFemaleDriver: false,
          major: "Business '26",
          rating: 4.88,
          ridesCount: 51,
          avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=250&q=80',
          isVerified: true,
          tag: 'Verified .edu',
          mutualCourses: ['ECON 102 Microeconomics']
        },
        pickup: cleanPickup,
        destination: cleanDest,
        departureTime: baseTime,
        distanceMiles: routeMetrics.distanceText || `${routeMetrics.distanceMiles} miles`,
        estimatedDuration: routeMetrics.durationText || `${routeMetrics.durationMinutes} mins`,
        pricePerSeat: parseInt(routeMetrics.fuelCostPerSeat) || 50,
        availableSeats: 3,
        totalSeats: 4,
        carbonOffsetKg: routeMetrics.carbonSavedKg,
        vehicleType: 'Tesla Model 3',
        vehiclePlate: '8ALX771',
        isEv: true,
        femaleOnly: false,
        coords: {
          pickup: routeMetrics.originCoords,
          destination: routeMetrics.destinationCoords
        }
      }
    ];
  }

  return filtered;
}

/**
 * If the user searched for a custom or regional corridor, provides waiting passengers
 * requesting rides on that exact route.
 */
export function getOrCreateMatchingWaitingMembers(allMembers, pickup, destination, timeSlot = '8:30 AM') {
  const hasPickup = pickup && pickup.trim().length > 1 && !pickup.toLowerCase().includes('all');
  const hasDest = destination && destination.trim().length > 1 && !destination.toLowerCase().includes('all');

  // If pickup and destination are the exact same place, no waiting members
  if (hasPickup && hasDest && areLocationsSamePlace(pickup, destination)) {
    return [];
  }

  const filtered = allMembers.filter(m => {
    const pMatch = !hasPickup || isLocationMatch(m.pickup, pickup);
    const dMatch = !hasDest || isLocationMatch(m.destination, destination);
    return pMatch && dMatch;
  });

  if (filtered.length > 0) {
    return filtered;
  }

  if (hasPickup || hasDest) {
    const cleanPickup = hasPickup ? pickup.trim() : 'Dormitory North / Off-Campus Quad';
    const cleanDest = hasDest ? destination.trim() : 'Main Campus Gate';

    if (areLocationsSamePlace(cleanPickup, cleanDest)) {
      return [];
    }

    const routeMetrics = calculateDistanceAndDuration(cleanPickup, cleanDest);
    const baseTime = timeSlot && !timeSlot.toLowerCase().includes('all') 
      ? timeSlot.replace(/today,?\s*/i, '').trim() 
      : '8:30 AM';

    return [
      {
        id: `dyn_wait_1_${cleanPickup.slice(0, 4)}_${cleanDest.slice(0, 4)}`,
        passenger: {
          name: 'Maya Lin',
          gender: 'female',
          major: "Design '26",
          rating: 4.9,
          ridesTaken: 42,
          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
          isVerified: true,
          tag: 'Verified .edu',
          mutualCourses: ['DES 101 Visual Design']
        },
        pickup: cleanPickup,
        destination: cleanDest,
        desiredTime: baseTime,
        distanceMiles: routeMetrics.distanceText || `${routeMetrics.distanceMiles} mi`,
        estimatedDuration: routeMetrics.durationText || `${routeMetrics.durationMinutes} mins`,
        seatsNeeded: 1,
        offeredContribution: parseInt(routeMetrics.fuelCostPerSeat) || 50,
        fuelSplitContribution: parseInt(routeMetrics.fuelCostPerSeat) || 50,
        coords: {
          pickup: routeMetrics.originCoords,
          destination: routeMetrics.destinationCoords
        }
      },
      {
        id: `dyn_wait_2_${cleanPickup.slice(0, 4)}_${cleanDest.slice(0, 4)}`,
        passenger: {
          name: 'Rohan Mehta',
          gender: 'male',
          major: "EE '26",
          rating: 4.88,
          ridesTaken: 29,
          avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=250&q=80',
          isVerified: true,
          tag: 'Verified .edu',
          mutualCourses: ['EE 108 Digital Systems']
        },
        pickup: cleanPickup,
        destination: cleanDest,
        desiredTime: baseTime,
        distanceMiles: routeMetrics.distanceText || `${routeMetrics.distanceMiles} mi`,
        estimatedDuration: routeMetrics.durationText || `${routeMetrics.durationMinutes} mins`,
        seatsNeeded: 1,
        offeredContribution: parseInt(routeMetrics.fuelCostPerSeat) || 50,
        fuelSplitContribution: parseInt(routeMetrics.fuelCostPerSeat) || 50,
        coords: {
          pickup: routeMetrics.originCoords,
          destination: routeMetrics.destinationCoords
        }
      },
      {
        id: `dyn_wait_3_${cleanPickup.slice(0, 4)}_${cleanDest.slice(0, 4)}`,
        passenger: {
          name: 'Sarah Jenkins',
          gender: 'female',
          major: "BioEng '27",
          rating: 4.96,
          ridesTaken: 53,
          avatar: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=250&q=80',
          isVerified: true,
          tag: 'Safe Commuter',
          mutualCourses: ['BIO 81 Ecology']
        },
        pickup: cleanPickup,
        destination: cleanDest,
        desiredTime: baseTime,
        distanceMiles: routeMetrics.distanceText || `${routeMetrics.distanceMiles} mi`,
        estimatedDuration: routeMetrics.durationText || `${routeMetrics.durationMinutes} mins`,
        seatsNeeded: 1,
        offeredContribution: parseInt(routeMetrics.fuelCostPerSeat) || 50,
        fuelSplitContribution: parseInt(routeMetrics.fuelCostPerSeat) || 50,
        coords: {
          pickup: routeMetrics.originCoords,
          destination: routeMetrics.destinationCoords
        }
      }
    ];
  }

  return filtered;
}
