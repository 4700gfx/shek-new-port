// Writes the approved resume data to JSON for the PDF script.
import { writeFileSync } from 'node:fs';
import * as r from '../content/resume.js';
import * as fe from '../content/resume-frontend.js';
writeFileSync(process.argv[2] || 'resume.json', JSON.stringify({ ...r, ...fe }, null, 2));
