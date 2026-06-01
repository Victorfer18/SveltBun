declare global {
	namespace App {
		interface Locals {
			user: import('$lib/domain/auth/User').User | null;
		}
	}
}

export {};
