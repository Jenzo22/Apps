/**
 * Simple test script to verify app setup
 * Run with: node test-script.js
 */

const fs = require('fs');
const path = require('path');

console.log('🧪 PromptPilot Setup Test\n');

const tests = [];
let passed = 0;
let failed = 0;

function test(name, condition) {
  tests.push({ name, condition });
  if (condition) {
    console.log(`✅ ${name}`);
    passed++;
  } else {
    console.log(`❌ ${name}`);
    failed++;
  }
}

// Test 1: Check package.json exists
test('package.json exists', fs.existsSync('package.json'));

// Test 2: Check required directories
test('app directory exists', fs.existsSync('app'));
test('components directory exists', fs.existsSync('components'));
test('lib directory exists', fs.existsSync('lib'));

// Test 3: Check key files
test('next.config.js exists', fs.existsSync('next.config.js'));
test('tsconfig.json exists', fs.existsSync('tsconfig.json'));
test('tailwind.config.ts exists', fs.existsSync('tailwind.config.ts'));

// Test 4: Check app structure
test('app/layout.tsx exists', fs.existsSync('app/layout.tsx'));
test('app/page.tsx exists', fs.existsSync('app/page.tsx'));

// Test 5: Check API routes
test('API auth routes exist', fs.existsSync('app/api/auth/login/route.ts') && fs.existsSync('app/api/auth/signup/route.ts'));
test('API lessons route exists', fs.existsSync('app/api/lessons/route.ts'));
test('API practice route exists', fs.existsSync('app/api/practice/feedback/route.ts'));

// Test 6: Check components
test('Navbar component exists', fs.existsSync('components/Navbar.tsx'));
test('AuthProvider exists', fs.existsSync('components/AuthProvider.tsx'));
test('Button component exists', fs.existsSync('components/ui/Button.tsx'));

// Test 7: Check lib files
test('Database lib exists', fs.existsSync('lib/db.ts'));
test('Utils lib exists', fs.existsSync('lib/utils.ts'));

// Test 8: Check pages
test('Dashboard page exists', fs.existsSync('app/dashboard/page.tsx'));
test('Learn page exists', fs.existsSync('app/learn/page.tsx'));
test('Practice page exists', fs.existsSync('app/practice/page.tsx'));
test('Library page exists', fs.existsSync('app/library/page.tsx'));
test('Leaderboard page exists', fs.existsSync('app/leaderboard/page.tsx'));
test('Coach page exists', fs.existsSync('app/coach/page.tsx'));
test('Pricing page exists', fs.existsSync('app/pricing/page.tsx'));

console.log('\n📊 Test Results:');
console.log(`✅ Passed: ${passed}`);
console.log(`❌ Failed: ${failed}`);
console.log(`📈 Total: ${tests.length}`);

if (failed === 0) {
  console.log('\n🎉 All tests passed! Your app structure is correct.');
  console.log('\n📝 Next steps:');
  console.log('1. Run: npm install');
  console.log('2. Create .env.local file');
  console.log('3. Run: npm run dev');
  console.log('4. Open http://localhost:3000');
} else {
  console.log('\n⚠️  Some tests failed. Please check the structure.');
  process.exit(1);
}


