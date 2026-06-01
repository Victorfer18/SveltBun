import { InvalidCredentialsError } from '$lib/domain/auth/errors/InvalidCredentialsError';
import type { AuthRepository, SessionRepository } from '$lib/domain/auth/AuthRepository';
import type { User } from '$lib/domain/auth/User';

const SESSION_TTL_MS = 60 * 60 * 1000;

export class LoginUser {
	constructor(
		private readonly authRepository: AuthRepository,
		private readonly sessionRepository: SessionRepository,
		private readonly verifyPassword: (password: string, hash: string) => boolean
	) {}

	async execute(email: string, password: string): Promise<{ sessionId: string; user: User }> {
		const record = await this.authRepository.findByEmail(email.trim().toLowerCase());
		if (!record || !this.verifyPassword(password, record.passwordHash)) {
			throw new InvalidCredentialsError();
		}

		const sessionId = await this.sessionRepository.create(record.user.id, SESSION_TTL_MS);
		return { sessionId, user: record.user };
	}
}

export class LogoutUser {
	constructor(private readonly sessionRepository: SessionRepository) {}

	async execute(sessionId: string): Promise<void> {
		await this.sessionRepository.delete(sessionId);
	}
}

export class GetCurrentUser {
	constructor(
		private readonly sessionRepository: SessionRepository,
		private readonly authRepository: AuthRepository
	) {}

	async execute(sessionId: string | undefined): Promise<User | null> {
		if (!sessionId) return null;
		const userId = await this.sessionRepository.find(sessionId);
		if (!userId) return null;
		return this.authRepository.findById(userId);
	}
}
