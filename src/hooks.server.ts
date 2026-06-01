import { authContainer } from '$lib/composition/authContainer';
import type { Handle } from '@sveltejs/kit';

export const handle: Handle = async ({ event, resolve }) => {
	const sessionId = event.cookies.get('session');
	event.locals.user = sessionId ? await authContainer.getCurrentUser.execute(sessionId) : null;
	return resolve(event);
};
