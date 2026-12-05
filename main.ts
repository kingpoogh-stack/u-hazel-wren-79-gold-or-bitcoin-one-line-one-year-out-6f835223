import * as fs from 'fs';
import * as path from 'path';

const outputDir = '/output';
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

const line = 'Bitcoin wins: post-halving supply cuts and ETF inflows weather steep drawdowns, outperforming record gold constrained by high real yields.';
fs.writeFileSync(path.join(outputDir, 'entry.txt'), line, 'utf-8');
