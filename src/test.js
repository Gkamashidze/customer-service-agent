import 'dotenv/config';
import { processMessage } from './agent/agent.js';

const testMessage = 'გამარჯობა, მჭირდება კორანდოს ხელის მუხრუჭის ხუნდები';

console.log('─────────────────────────────────────────────');
console.log('Wish Motors — Phase 1 local test');
console.log('─────────────────────────────────────────────');
console.log(`Client: ${testMessage}`);
console.log('─────────────────────────────────────────────');

try {
  const { reply } = await processMessage({
    message: testMessage,
    conversationHistory: [],
    clientContext: { platform: 'test', platformId: 'local-test-001' },
  });

  console.log(`Agent:  ${reply}`);
} catch (err) {
  console.error('Test failed:', err.message);
  process.exit(1);
}

console.log('─────────────────────────────────────────────');
