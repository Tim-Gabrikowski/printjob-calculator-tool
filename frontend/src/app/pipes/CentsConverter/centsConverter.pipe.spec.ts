import { CentsConverter } from './centsConverter.pipe';

describe('PriceStringPipe', () => {
	it('create an instance', () => {
		const pipe = new CentsConverter();
		expect(pipe).toBeTruthy();
	});
});
