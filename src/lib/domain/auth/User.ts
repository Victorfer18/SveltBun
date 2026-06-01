export class User {
	private constructor(
		readonly id: string,
		readonly email: string,
		readonly name: string
	) {}

	static create(props: { id: string; email: string; name: string }): User {
		return new User(props.id, props.email.toLowerCase(), props.name);
	}
}

export interface Session {
	id: string;
	userId: string;
	expiresAt: number;
}
