import { GetCurrentUser, LoginUser, LogoutUser } from '$lib/application/auth/LoginUser';
import {
	InMemoryAuthRepository,
	InMemorySessionStore,
	verifyDemoPassword
} from '$lib/infrastructure/auth/InMemoryAuthRepository';

const authRepository = new InMemoryAuthRepository();
const sessionRepository = new InMemorySessionStore();

export const authContainer = {
	login: new LoginUser(authRepository, sessionRepository, verifyDemoPassword),
	logout: new LogoutUser(sessionRepository),
	getCurrentUser: new GetCurrentUser(sessionRepository, authRepository)
};

/** Credenciais demo para testes manuais e documentação. */
export const DEMO_CREDENTIALS = {
	email: 'trainer@pokedex.dev',
	password: 'pikachu123'
} as const;
