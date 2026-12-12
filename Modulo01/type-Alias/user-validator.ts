import type {userValidator} from './user-validator-type';
import {adminUser, viewerUser} from './test-user';

const validateUser: userValidator = (user) => {
    if (!user.isActive) return false;
    if (!user.userName.includes("@")) return false;
    if(user.password.length < 5) return false;

    return true;
}   

console.log("Validating admin user:", validateUser(adminUser));