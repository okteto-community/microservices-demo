// Simple E2E test for result service

const http = require('http');

// Configuration
const NAMESPACE = process.env.OKTETO_NAMESPACE || 'default';
const SERVICE_HOST = process.env.SERVICE_HOST || `result.${NAMESPACE}.svc.cluster.local`;
const SERVICE_PORT = process.env.SERVICE_PORT || 80;
const TIMEOUT = 10000;

// Test helper to make HTTP requests
function makeRequest(path) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: SERVICE_HOST,
      port: SERVICE_PORT,
      path: path,
      method: 'GET',
      timeout: TIMEOUT
    };

    const req = http.request(options, (res) => {
      let data = '';

      res.on('data', (chunk) => {
        data += chunk;
      });

      res.on('end', () => {
        resolve({
          statusCode: res.statusCode,
          headers: res.headers,
          body: data
        });
      });
    });

    req.on('error', (error) => {
      reject(error);
    });

    req.on('timeout', () => {
      req.destroy();
      reject(new Error('Request timeout'));
    });

    req.end();
  });
}

// Test cases
async function runE2ETests() {
  console.log('Running E2E tests for result service...');
  console.log(`Target: http://${SERVICE_HOST}:${SERVICE_PORT}\n`);

  let passed = 0;
  let failed = 0;

  // Test 1: Service is accessible
  try {
    console.log('Test 1: Check if service is accessible...');
    const response = await makeRequest('/');

    if (response.statusCode === 200) {
      console.log('✓ Test 1 passed: Service returned status 200');
      passed++;
    } else {
      console.log(`✗ Test 1 failed: Expected status 200, got ${response.statusCode}`);
      failed++;
    }
  } catch (e) {
    console.log('✗ Test 1 failed with error:', e.message);
    failed++;
  }

  // Test 2: HTML content is served
  try {
    console.log('\nTest 2: Check if HTML content is served...');
    const response = await makeRequest('/');

    if (response.body.includes('<html') || response.body.includes('<!DOCTYPE')) {
      console.log('✓ Test 2 passed: Service returns HTML content');
      passed++;
    } else {
      console.log('✗ Test 2 failed: Response does not contain HTML');
      failed++;
    }
  } catch (e) {
    console.log('✗ Test 2 failed with error:', e.message);
    failed++;
  }

  // Test 3: Static files are accessible
  try {
    console.log('\nTest 3: Check if static files are accessible...');
    const response = await makeRequest('/stylesheets/style.css');

    if (response.statusCode === 200) {
      console.log('✓ Test 3 passed: Static CSS file is accessible');
      passed++;
    } else {
      console.log(`✗ Test 3 failed: Expected status 200, got ${response.statusCode}`);
      failed++;
    }
  } catch (e) {
    console.log('✗ Test 3 failed with error:', e.message);
    failed++;
  }

  // Test 4: Socket.io client is available
  try {
    console.log('\nTest 4: Check if Socket.io client is available...');
    const response = await makeRequest('/socket.io/socket.io.js');

    if (response.statusCode === 200) {
      console.log('✓ Test 4 passed: Socket.io client is available');
      passed++;
    } else {
      console.log(`✗ Test 4 failed: Expected status 200, got ${response.statusCode}`);
      failed++;
    }
  } catch (e) {
    console.log('✗ Test 4 failed with error:', e.message);
    failed++;
  }

  // Summary
  console.log('\n===========================');
  console.log('E2E Test Summary:');
  console.log(`  Passed: ${passed}`);
  console.log(`  Failed: ${failed}`);
  console.log('===========================');

  if (failed > 0) {
    process.exit(1);
  }
}

// Run tests
runE2ETests();
