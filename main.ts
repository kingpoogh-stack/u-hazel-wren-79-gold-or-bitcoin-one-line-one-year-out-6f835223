import * as fs from 'fs';
import * as path from 'path';

const outputDir = '/output';
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

const line = 'Bitcoin wins: post-halving supply cuts and ETF inflows absorb high volatility, outperforming record gold pressured by elevated real yields.';
fs.writeFileSync(path.join(outputDir, 'entry.txt'), line, 'utf-8');
