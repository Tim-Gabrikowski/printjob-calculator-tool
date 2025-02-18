import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
	name: 'priceString',
})
export class PriceStringPipe implements PipeTransform {
	transform(
		value: number = 0,
		cents: boolean = true,
		euroSign: boolean = true,
		...args: unknown[]
	): string {
		const euros = cents ? (value / 100).toFixed(2) : value;

		return euroSign ? `${euros} €` : euros.toString();
	}
}
