export class Stat {
	private constructor(
		readonly name: string,
		readonly baseValue: number
	) {}

	static create(name: string, baseValue: number): Stat {
		if (!name.trim()) throw new Error('Stat name cannot be empty');
		if (baseValue < 0) throw new Error('Stat base value cannot be negative');
		return new Stat(name.trim().toLowerCase(), baseValue);
	}
}
