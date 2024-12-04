import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
	name: 'uuid',
})
export class UuidPipe implements PipeTransform {
	transform(value: string = '---', ...args: unknown[]): unknown {
		return value.substring(min(value.length - 6, value.length));
	}
}
function min(arg0: number, arg1: number): number {
	return arg0 < arg1 ? arg0 : arg1;
}
