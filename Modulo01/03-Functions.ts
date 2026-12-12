const VALID_USER = "admin";
const VALID_PASSW = "password123";

function login(username: string, password: string): boolean {
    if (username === VALID_USER && password === VALID_PASSW) {
        console.log("Login successful!");
        return true;
    } else {
        console.log("Invalid username or password.");
        return false;
    }
}

function LoginTernary(username: string, password: string): boolean {
    const isSuccessful = username === VALID_USER && password === VALID_PASSW;
    console.log(isSuccessful ? `Ternary: Login successful ${username}` : `Ternary:  Invalid username or password ${username}`);

    return isSuccessful;
}

function loginEarlyReturn(username: string = "Guest", password: string = "password123"): boolean {
    if (username !== VALID_USER && password !== VALID_PASSW) {
        console.log(`EarlyReturn: Invalid username ${username}`);
        return false;
    }
    // if (password !== VALID_PASSW) {
    //    console.log(`EarlyReturn:Invalid password for ${username}`);
    //    return false;
    // }
    console.log(`EarlyReturn: Login successful for ${username}`);
    return true;
}

function loginGuardClauses(username: string, password: string): boolean {
    if (username !== VALID_USER) {
        console.log(`GuardClause: Invalid username ${username}`);
        return false;
    }

    if (password !== VALID_PASSW) {
        console.log(`GuardClause: Invalid password for ${username}`);
        return false;
    }
    console.log(`GuardClause: Login successful for ${username}`);
    return true;
}

const loginDemo = login("admin", "password123");
const loginTernaryDemo = LoginTernary("admin", "password123");
const loginEarlyReturnDemo = loginEarlyReturn("admin11", "password1234");
const loginGuardClausesDemo = loginGuardClauses("admin", "password1235");

console.log(`Login demo result: ${loginDemo}`);
console.log(`Login ternary demo result: ${loginTernaryDemo}`);
console.log(`Login early return demo result: ${loginEarlyReturnDemo}`);
console.log(`Login guard clauses demo result: ${loginGuardClausesDemo}`);