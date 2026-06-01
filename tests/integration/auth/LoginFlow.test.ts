import { describe, expect, test } from 'bun:test';
import { authContainer, DEMO_CREDENTIALS } from '$lib/composition/authContainer';

describe('Login integration (use case + infra)', () => {
	test('fluxo completo login → sessão → logout', async () => {
		const { sessionId, user } = await authContainer.login.execute(
			DEMO_CREDENTIALS.email,
			DEMO_CREDENTIALS.password
		);

		expect(user.name).toBe('Ash');

		const current = await authContainer.getCurrentUser.execute(sessionId);
		expect(current?.email).toBe(DEMO_CREDENTIALS.email);

		await authContainer.logout.execute(sessionId);
		expect(await authContainer.getCurrentUser.execute(sessionId)).toBeNull();
	});
});
