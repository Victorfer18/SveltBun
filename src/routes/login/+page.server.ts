import { InvalidCredentialsError } from '$lib/domain/auth/errors/InvalidCredentialsError';
import { toUserDto } from '$lib/application/auth/UserMapper';
import { authContainer } from '$lib/composition/authContainer';
import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	return { user: toUserDto(locals.user) };
};

export const actions: Actions = {
	default: async ({ request, cookies }) => {
		const formData = await request.formData();
		const email = String(formData.get('email') ?? '');
		const password = String(formData.get('password') ?? '');

		try {
			const { sessionId, user } = await authContainer.login.execute(email, password);
			cookies.set('session', sessionId, {
				path: '/',
				httpOnly: true,
				sameSite: 'lax',
				maxAge: 60 * 60
			});
			throw redirect(303, '/profile');
		} catch (error) {
			if (error instanceof Response) throw error;
			if (error instanceof InvalidCredentialsError) {
				return fail(400, { error: 'E-mail ou senha inválidos', email });
			}
			throw error;
		}
	}
};
