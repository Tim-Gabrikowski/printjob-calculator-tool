import { FileAnalyzer } from '@polar3d/file-analyzer';
import { readFile } from 'fs/promises';

(async () => {
	const analyzer = new FileAnalyzer();
	const buffer = await readFile('./test.3mf');
	const uint8 = new Uint8Array(buffer);

	const file = new File([uint8], 'test.3mf', {
		type: 'application/vnd.ms-package.3dmanufacturing-3dmodel+xml',
	});

	const results = await analyzer.analyzeFileDetailed(file);
	console.log(results);
})();
