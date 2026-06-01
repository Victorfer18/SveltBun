import { authContainer } from '$lib/composition/authContainer';
import { redirect } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

export const POST: RequestHandler = async ({ cookies }) => {
	const sessionId = cookies.get('session');
	if (sessionId) {
		await authContainer.logout.execute(sessionId);
	}
	cookies.delete('session', { path: '/' });
	redirect(303, '/login');
};
