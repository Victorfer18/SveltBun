import { User } from '$lib/domain/auth/User';
import type { AuthRepository, SessionRepository } from '$lib/domain/auth/AuthRepository';

interface SessionEntry {
	userId: string;
	expiresAt: number;
}

/** Demo: senha em texto plano só para POC — nunca use em produção. */
function demoHash(password: string): string {
	return `demo:${password}`;
}

export function verifyDemoPassword(password: string, hash: string): boolean {
	return hash === demoHash(password);
}

const DEMO_USERS = [
	{
		user: User.create({
			id: '1',
			email: 'trainer@pokedex.dev',
			name: 'Ash'
		}),
		passwordHash: demoHash('pikachu123')
	}
];

export class InMemoryAuthRepository implements AuthRepository {
	async findByEmail(email: string): Promise<{ user: User; passwordHash: string } | null> {
		return DEMO_USERS.find((entry) => entry.user.email === email) ?? null;
	}

	async findById(id: string): Promise<User | null> {
		return DEMO_USERS.find((entry) => entry.user.id === id)?.user ?? null;
	}
}

export class InMemorySessionStore implements SessionRepository {
	private readonly sessions = new Map<string, SessionEntry>();

	async create(userId: string, ttlMs: number): Promise<string> {
		const id = crypto.randomUUID();
		this.sessions.set(id, { userId, expiresAt: Date.now() + ttlMs });
		return id;
	}

	async find(sessionId: string): Promise<string | null> {
		const entry = this.sessions.get(sessionId);
		if (!entry) return null;
		if (Date.now() > entry.expiresAt) {
			this.sessions.delete(sessionId);
			return null;
		}
		return entry.userId;
	}

	async delete(sessionId: string): Promise<void> {
		this.sessions.delete(sessionId);
	}
}
