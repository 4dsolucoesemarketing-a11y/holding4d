import { config } from 'dotenv';
config();

import '@/ai/flows/generate-portfolio-summary.ts';
import '@/ai/flows/suggest-portfolio-rebalancing.ts';