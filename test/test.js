/**
 * SummarAI - Basic Tests
 *
 * Simple validation tests for the summarization engine.
 * Run with: node test/test.js
 */

import { createSummarizer, STYLES } from '../src/summarizer.js';

// ── Test Helpers ─────────────────────────────────────────────────────────────
let passed = 0;
let failed = 0;

function assert(condition, message) {
  if (condition) {
    console.log(`  ✅ ${message}`);
    passed++;
  } else {
    console.log(`  ❌ ${message}`);
    failed++;
  }
}

// ── Tests ────────────────────────────────────────────────────────────────────

console.log('\n🧪 SummarAI Tests\n');

// Test 1: STYLES constant
console.log('📦 STYLES constant:');
assert(STYLES.CONCISE === 'concise', 'STYLES.CONCISE is "concise"');
assert(STYLES.DETAILED === 'detailed', 'STYLES.DETAILED is "detailed"');
assert(STYLES.BULLETS === 'bullets', 'STYLES.BULLETS is "bullets"');

// Test 2: createSummarizer validation
console.log('\n🔧 createSummarizer validation:');
try {
  createSummarizer({ apiKey: '' });
  assert(false, 'Should throw error for empty API key');
} catch (error) {
  assert(error.message.includes('API key is required'), 'Throws error for empty API key');
}

try {
  createSummarizer({});
  assert(false, 'Should throw error for missing API key');
} catch (error) {
  assert(error.message.includes('API key is required'), 'Throws error for missing API key');
}

// Test 3: Summarizer instance creation
console.log('\n🏭 Summarizer instance:');
const summarizer = createSummarizer({ apiKey: 'test-key' });
assert(typeof summarizer.summarize === 'function', 'Instance has summarize method');

// Test 4: Empty text handling
console.log('\n📝 Input validation:');
try {
  await summarizer.summarize('');
  assert(false, 'Should throw error for empty text');
} catch (error) {
  assert(error.message.includes('No text provided'), 'Throws error for empty text');
}

try {
  await summarizer.summarize('   ');
  assert(false, 'Should throw error for whitespace-only text');
} catch (error) {
  assert(error.message.includes('No text provided'), 'Throws error for whitespace-only text');
}

// ── Results ──────────────────────────────────────────────────────────────────
console.log(`\n${'═'.repeat(40)}`);
console.log(`Results: ${passed} passed, ${failed} failed`);
console.log(`${'═'.repeat(40)}\n`);

if (failed > 0) {
  process.exit(1);
}
