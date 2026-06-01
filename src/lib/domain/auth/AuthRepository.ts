import type { User } from './User';

export interface AuthRepository {
	findByEmail(email: string): Promise<{ user: User; passwordHash: string } | null>;
	findById(id: string): Promise<User | null>;
}

export interface SessionRepository {
	create(userId: string, ttlMs: number): Promise<string>;
	find(sessionId: string): Promise<string | null>;
	delete(sessionId: string): Promise<void>;
}
