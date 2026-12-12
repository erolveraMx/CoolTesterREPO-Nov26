import type { TestUser } from './test-user-types';

export const adminUser: TestUser = {
    userName: "admin@test.com",
    password: "adminPassword123",
    isActive: true,
    role: 'admin'
};

export  const viewerUser: TestUser = {
    userName: "viewer@test.com",
    password: "viewerPassword123",
    isActive: true,
    role: "viewer"
}