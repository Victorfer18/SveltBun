import { redirect } from '@sveltejs/kit';
import { toUserDto } from '$lib/application/auth/UserMapper';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	if (!locals.user) {
		redirect(303, '/login');
	}
	return { user: toUserDto(locals.user)! };
};
