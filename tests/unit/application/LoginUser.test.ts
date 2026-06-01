import { describe, expect, test } from 'bun:test';
import { GetCurrentUser, LoginUser, LogoutUser } from '$lib/application/auth/LoginUser';
import { InvalidCredentialsError } from '$lib/domain/auth/errors/InvalidCredentialsError';
import { User } from '$lib/domain/auth/User';
import type { AuthRepository, SessionRepository } from '$lib/domain/auth/AuthRepository';
import {
	InMemoryAuthRepository,
	InMemorySessionStore,
	verifyDemoPassword
} from '$lib/infrastructure/auth/InMemoryAuthRepository';

describe('LoginUser', () => {
	const authRepo = new InMemoryAuthRepository();
	const sessionRepo = new InMemorySessionStore();
	const login = new LoginUser(authRepo, sessionRepo, verifyDemoPassword);

	test('login com credenciais demo', async () => {
		const result = await login.execute('trainer@pokedex.dev', 'pikachu123');
		expect(result.user.name).toBe('Ash');
		expect(result.sessionId).toBeTruthy();
	});

	test('rejeita senha errada', async () => {
		await expect(login.execute('trainer@pokedex.dev', 'wrong')).rejects.toThrow(
			InvalidCredentialsError
		);
	});

	test('sessão válida após login', async () => {
		const sessionRepo2 = new InMemorySessionStore();
		const login2 = new LoginUser(authRepo, sessionRepo2, verifyDemoPassword);
		const getCurrent = new GetCurrentUser(sessionRepo2, authRepo);

		const { sessionId } = await login2.execute('trainer@pokedex.dev', 'pikachu123');
		const user = await getCurrent.execute(sessionId);

		expect(user?.email).toBe('trainer@pokedex.dev');
	});

	test('logout invalida sessão', async () => {
		const sessionRepo3 = new InMemorySessionStore();
		const login3 = new LoginUser(authRepo, sessionRepo3, verifyDemoPassword);
		const logout = new LogoutUser(sessionRepo3);
		const getCurrent = new GetCurrentUser(sessionRepo3, authRepo);

		const { sessionId } = await login3.execute('trainer@pokedex.dev', 'pikachu123');
		await logout.execute(sessionId);

		expect(await getCurrent.execute(sessionId)).toBeNull();
	});
});

describe('AuthRepository mock', () => {
	test('findById retorna usuário', async () => {
		const repo = new InMemoryAuthRepository();
		const user = await repo.findById('1');
		expect(user).toEqual(User.create({ id: '1', email: 'trainer@pokedex.dev', name: 'Ash' }));
	});
});
