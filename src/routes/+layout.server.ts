import type { LayoutServerLoad } from './$types';
import { toUserDto } from '$lib/application/auth/UserMapper';

export const load: LayoutServerLoad = async ({ locals }) => {
	return { user: toUserDto(locals.user) };
};
