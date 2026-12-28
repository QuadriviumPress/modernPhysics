// MyST merges static files into its persistent public directory. Retired
// modules would otherwise remain in public.json after an incremental build.
import { rmSync } from 'node:fs';
rmSync('_build/site/public/animations', { recursive: true, force: true });
