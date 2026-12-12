// Alias 

import type { UserRole } from './user-role-type';

export type TestUser = {
    userName: string;
    password: string;
    isActive: boolean;
    role?: UserRole; // Optional property with the ? sign
};