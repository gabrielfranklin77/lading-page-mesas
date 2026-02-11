import { rmSync } from 'fs';
import { join } from 'path';

const nextDir = join(process.cwd(), '.next');
try {
  rmSync(nextDir, { recursive: true, force: true });
  console.log('Successfully cleaned .next cache directory');
} catch (e) {
  console.log('No .next cache to clean or error:', e.message);
}
