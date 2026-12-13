import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
	name: 'uuid',
	standalone: false
})
export class UuidPipe implements PipeTransform {
	transform(
		value: string = '---',
		type: string = 'last',
		len: number = 8,
		...args: unknown[]
	): string {
		switch (type) {
			case 'full':
				return value;
			case 'noMiddle':
				return noMiddle(value, len);
			case 'last':
				let p = value.split('-');
				return p[p.length - 1];
			default:
				return sub(value, len);
		}
	}
}
function min(arg0: number, arg1: number): number {
	return arg0 < arg1 ? arg0 : arg1;
}
function sub(str: string, len: number): string {
	return str.substring(min(str.length - len, str.length));
}
function noMiddle(str: string, len: number): string {
	let p = str.split('-');
	return sub(p[0], len) + '...' + sub(p[p.length - 1], len);
}
