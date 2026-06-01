import type { User } from '$lib/domain/auth/User';

export interface UserDto {
	id: string;
	email: string;
	name: string;
}

export function toUserDto(user: User | null): UserDto | null {
	if (!user) return null;
	return { id: user.id, email: user.email, name: user.name };
}
