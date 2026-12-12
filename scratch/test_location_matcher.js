// Test script for locationMatcher.js
import { isLocationMatch, getOrCreateMatchingRides, getOrCreateMatchingWaitingMembers } from '../src/utils/locationMatcher.js';
import { INITIAL_RIDES, INITIAL_WAITING_MEMBERS } from '../src/data/campusState.js';

console.log('=== RUNNING LOCATION MATCHER VERIFICATION TESTS ===\n');

let passed = 0;
let total = 0;

function assert(condition, message) {
  total++;
  if (condition) {
    console.log(`✓ [PASS] ${message}`);
    passed++;
  } else {
    console.error(`✗ [FAIL] ${message}`);
  }
}

// 1. isLocationMatch distinctiveness
assert(isLocationMatch('Oakwood Apartments', 'Oakwood Apartments'), 'Exact match works');
assert(isLocationMatch('Oakwood Apartments', 'Oakwood'), 'Substring distinct token matches');
assert(!isLocationMatch('Westwood Apartments', 'Oakwood Apartments'), 'Westwood does NOT match Oakwood');
assert(!isLocationMatch('The Verge Apartments', 'Oakwood Apartments'), 'The Verge does NOT match Oakwood');
assert(isLocationMatch('Gate 1 - Main Campus Gate', 'Main Campus Gate'), 'Gate 1 - Main Campus Gate matches Main Campus Gate');
assert(!isLocationMatch('Gate 2 - STEM Quad', 'Gate 1 - Main Campus Gate'), 'Gate 2 does NOT match Gate 1');
assert(isLocationMatch('Oakwood Apartments', 'Oakwood Apartments'), 'Same location matches itself');

// 2. getOrCreateMatchingRides for existing corridor: Oakwood -> Main Campus Gate
const oakwoodRides = getOrCreateMatchingRides(INITIAL_RIDES, 'Oakwood Apartments', 'Main Campus Gate', '8:15 AM');
assert(oakwoodRides.length > 0, 'Found matching rides for Oakwood -> Main Campus Gate');
assert(oakwoodRides.every(r => isLocationMatch(r.pickup, 'Oakwood Apartments')), 'All returned rides have Oakwood pickup');
assert(oakwoodRides.every(r => isLocationMatch(r.destination, 'Main Campus Gate')), 'All returned rides have Main Campus Gate destination');

// 3. getOrCreateMatchingRides for custom corridor: San Jose State -> Stanford
const customRides = getOrCreateMatchingRides(INITIAL_RIDES, 'San Jose State University', 'Stanford University', '8:30 AM');
console.log('customRides length:', customRides.length);
if (customRides.length !== 3) {
  console.log('customRides returned:', customRides.map(r => ({ id: r.id, p: r.pickup, d: r.destination })));
}
assert(customRides.length === 3, 'Created 3 dynamic rides for custom corridor');
assert(customRides.every(r => r.pickup === 'San Jose State University'), 'Returned rides have exact searched pickup');
assert(customRides.every(r => r.destination === 'Stanford University'), 'Returned rides have exact searched destination');

// 4. getOrCreateMatchingWaitingMembers for existing corridor
const waitOakwood = getOrCreateMatchingWaitingMembers(INITIAL_WAITING_MEMBERS, 'Oakwood Apartments', 'Main Campus Gate', '8:30 AM');
assert(waitOakwood.length > 0, 'Found waiting members for Oakwood -> Main Campus Gate');
assert(waitOakwood.every(m => isLocationMatch(m.pickup, 'Oakwood Apartments')), 'Waiting members have Oakwood pickup');
assert(waitOakwood.every(m => isLocationMatch(m.destination, 'Main Campus Gate')), 'Waiting members have Main Campus Gate destination');

// 5. Same pickup and destination should return empty array (invalid route)
const sameLocRides = getOrCreateMatchingRides(INITIAL_RIDES, 'Oakwood Apartments', 'Oakwood Apartments', '8:15 AM');
assert(sameLocRides.length === 0, 'Same pickup and destination returns 0 rides (invalid carpool)');

const sameLocMembers = getOrCreateMatchingWaitingMembers(INITIAL_WAITING_MEMBERS, 'Oakwood Apartments', 'Oakwood Apartments', '8:15 AM');
assert(sameLocMembers.length === 0, 'Same pickup and destination returns 0 waiting members (invalid carpool)');

console.log(`\n=== RESULTS: ${passed}/${total} TESTS PASSED ===`);
if (passed === total) {
  process.exit(0);
} else {
  process.exit(1);
}
