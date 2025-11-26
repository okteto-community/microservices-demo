// Simple unit test for collectVotesFromResult function

function collectVotesFromResult(result) {
  var votes = { a: 0, b: 0 };

  result.rows.forEach(function (row) {
    votes[row.vote] = parseInt(row.count);
  });

  return votes;
}

// Test cases
function testCollectVotesFromResult() {
  console.log('Running unit tests for collectVotesFromResult...\n');

  let passed = 0;
  let failed = 0;

  // Test 1: Empty result
  try {
    const result1 = { rows: [] };
    const votes1 = collectVotesFromResult(result1);
    if (votes1.a === 0 && votes1.b === 0) {
      console.log('✓ Test 1 passed: Empty result returns zero votes');
      passed++;
    } else {
      console.log('✗ Test 1 failed: Expected {a: 0, b: 0}, got', votes1);
      failed++;
    }
  } catch (e) {
    console.log('✗ Test 1 failed with error:', e.message);
    failed++;
  }

  // Test 2: Result with votes for option 'a'
  try {
    const result2 = { rows: [{ vote: 'a', count: '5' }] };
    const votes2 = collectVotesFromResult(result2);
    if (votes2.a === 5 && votes2.b === 0) {
      console.log('✓ Test 2 passed: Correctly counts votes for option a');
      passed++;
    } else {
      console.log('✗ Test 2 failed: Expected {a: 5, b: 0}, got', votes2);
      failed++;
    }
  } catch (e) {
    console.log('✗ Test 2 failed with error:', e.message);
    failed++;
  }

  // Test 3: Result with votes for both options
  try {
    const result3 = { rows: [
      { vote: 'a', count: '10' },
      { vote: 'b', count: '15' }
    ]};
    const votes3 = collectVotesFromResult(result3);
    if (votes3.a === 10 && votes3.b === 15) {
      console.log('✓ Test 3 passed: Correctly counts votes for both options');
      passed++;
    } else {
      console.log('✗ Test 3 failed: Expected {a: 10, b: 15}, got', votes3);
      failed++;
    }
  } catch (e) {
    console.log('✗ Test 3 failed with error:', e.message);
    failed++;
  }

  // Summary
  console.log('\n===========================');
  console.log('Test Summary:');
  console.log(`  Passed: ${passed}`);
  console.log(`  Failed: ${failed}`);
  console.log('===========================');

  if (failed > 0) {
    process.exit(1);
  }
}

// Run tests
testCollectVotesFromResult();
