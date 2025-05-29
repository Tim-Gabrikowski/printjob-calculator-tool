import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
	name: 'centsConverter',
})
export class CentsConverter implements PipeTransform {
	transform(value: number = 0): number {
		return value / 100;
	}
}
