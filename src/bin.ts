import { run } from 'cmd-ts';

import { CommandScreenshot } from './screenshot.js';

void run(CommandScreenshot, process.argv.slice(2));
