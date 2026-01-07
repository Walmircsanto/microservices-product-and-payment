import { createHash } from 'crypto';
import 'dotenv/config';

function generateSHA256Hash(input: string): string {
  return createHash('sha256').update(input).digest('hex');
}
export default generateSHA256Hash;
