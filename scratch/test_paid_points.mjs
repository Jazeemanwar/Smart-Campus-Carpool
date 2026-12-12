const SERVER_URL = 'http://localhost:5174';

async function runTests() {
  console.log('--- Starting Paid Eco-Points Verification ---');
  
  // 1. Register a new student
  const uniqueEmail = 'paid_test_' + Date.now() + '@university.edu';
  console.log('\n1. Registering new student account: ' + uniqueEmail);
  
  const regRes = await fetch(SERVER_URL + '/api/users/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: 'Eco Commuter Test',
      email: uniqueEmail,
      studentId: 'STU-99482',
      role: 'rider',
      password: 'TestPassword123!'
    })
  });
  
  const regData = await regRes.json();
  if (!regRes.ok) {
    throw new Error('Registration failed: ' + JSON.stringify(regData));
  }
  
  console.log('? Registration successful.');
  console.log('  Initial ecoCredits: ' + regData.user.ecoCredits + ' (Expected: 0)');
  console.log('  Initial purchaseHistory: ' + JSON.stringify(regData.user.purchaseHistory) + ' (Expected: [])');
  
  if (regData.user.ecoCredits !== 0) {
    throw new Error('Expected initial ecoCredits to be 0, got ' + regData.user.ecoCredits);
  }
  if (!Array.isArray(regData.user.purchaseHistory) || regData.user.purchaseHistory.length !== 0) {
    throw new Error('Expected empty purchaseHistory array');
  }

  // 2. Fetch available rides to test booking with 0 points
  console.log('\n2. Testing booking attempt with 0 points...');
  const ridesRes = await fetch(SERVER_URL + '/api/rides');
  const ridesData = await ridesRes.json();
  const testRide = ridesData.rides[0];
  
  if (!testRide) {
    throw new Error('No rides found for test booking');
  }

  const failBookRes = await fetch(SERVER_URL + '/api/rides/' + testRide.id + '/book', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      passengerId: regData.user.id,
      passengerEmail: regData.user.email,
      paymentMethod: 'eco_credits',
      creditsPerSeat: 25
    })
  });
  
  const failBookData = await failBookRes.json();
  console.log('  Booking response status: ' + failBookRes.status);
  console.log('  Booking response message: ' + (failBookData.error || failBookData.message));
  
  if (failBookRes.status !== 400 && !failBookData.error?.includes('Insufficient')) {
    throw new Error('Expected booking to fail due to Insufficient Eco-Credits');
  }
  console.log('? Confirmed: 0 points cannot book free ride.');

  // 3. Purchase Starter Pack (50 points / ?50)
  console.log('\n3. Purchasing Starter Pack (50 Points / ?50 via UPI)...');
  const purchaseRes = await fetch(SERVER_URL + '/api/users/' + regData.user.id + '/purchase-points', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      points: 50,
      amountPaid: 50,
      paymentMethod: 'UPI (GPay / PhonePe)',
      packName: 'Starter Pack'
    })
  });
  
  const purchaseData = await purchaseRes.json();
  if (!purchaseRes.ok) {
    throw new Error('Purchase failed: ' + JSON.stringify(purchaseData));
  }
  
  console.log('? Purchase successful!');
  console.log('  New ecoCredits: ' + purchaseData.user.ecoCredits + ' (Expected: 50)');
  console.log('  Transaction ID: ' + purchaseData.transaction.id);
  console.log('  Transaction: Pack=' + purchaseData.transaction.packName + ', Paid=?' + purchaseData.transaction.amountPaid + ', Method=' + purchaseData.transaction.paymentMethod);
  
  if (purchaseData.user.ecoCredits !== 50) {
    throw new Error('Expected ecoCredits to be 50 after purchase');
  }

  // 4. Redeem Free Ride now that user has 50 points (costs 25)
  console.log('\n4. Redeeming free ride using paid Eco-Credits (25 points)...');
  const redeemRes = await fetch(SERVER_URL + '/api/rides/' + testRide.id + '/book', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      passengerId: regData.user.id,
      passengerEmail: regData.user.email,
      paymentMethod: 'eco_credits',
      creditsPerSeat: 25
    })
  });
  
  const redeemData = await redeemRes.json();
  if (!redeemRes.ok) {
    throw new Error('Redemption failed: ' + JSON.stringify(redeemData));
  }
  
  console.log('? Ride redeemed successfully using Eco-Credits!');
  console.log('  Remaining ecoCredits: ' + redeemData.user.ecoCredits + ' (Expected: 25)');
  
  if (redeemData.user.ecoCredits !== 25) {
    throw new Error('Expected remaining balance 25');
  }

  // 5. Purchase Value Pack (120 points / ?100 via University Student ID)
  console.log('\n5. Purchasing Value Pack (120 Points / ?100 via Campus ID Card)...');
  const purchase2Res = await fetch(SERVER_URL + '/api/users/' + regData.user.id + '/purchase-points', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      points: 120,
      amountPaid: 100,
      paymentMethod: 'University Student ID / Campus Cash',
      packName: 'Commuter Value Pack'
    })
  });
  
  const purchase2Data = await purchase2Res.json();
  if (!purchase2Res.ok) {
    throw new Error('Second purchase failed: ' + JSON.stringify(purchase2Data));
  }
  
  console.log('? Second purchase successful!');
  console.log('  New ecoCredits: ' + purchase2Data.user.ecoCredits + ' (Expected: 145 = 25 + 120)');
  console.log('  Total transactions in history: ' + purchase2Data.user.purchaseHistory.length + ' (Expected: 2)');
  
  if (purchase2Data.user.ecoCredits !== 145) {
    throw new Error('Expected ecoCredits 145');
  }
  if (purchase2Data.user.purchaseHistory.length !== 2) {
    throw new Error('Expected 2 items in purchaseHistory');
  }

  console.log('\n=========================================');
  console.log('?? ALL PAID ECO-POINTS TESTS PASSED! ??');
  console.log('=========================================\n');
}

runTests().catch(err => {
  console.error('\n? TEST FAILED:', err);
  process.exit(1);
});
