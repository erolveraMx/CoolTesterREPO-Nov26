import { BasePage } from "./base-page";

export class LoginPage extends BasePage {
    private usernameInputSelector: string = "#username"; // Example selector for username input field
    private passwordInputSelector: string = "#password"; // Example selector for password input field
    private loginButtonSelector: string = ".login_btn"; // Example selector for login button
    
    constructor(baseUrl: string) {
        super(baseUrl);
    }

    typeUsername(username: string): void {
        console.log(`Typing username: "${username}" into the input field with selector: ${this.usernameInputSelector}`);
        // Here you would typically have code to interact with the username input field, e.g., using a testing library to type the username.
    }

    typePassword(password: string): void {
        console.log(`Typing password: "${password}" into the input field with selector: ${this.passwordInputSelector}`);
        // Here you would typically have code to interact with the password input field, e.g., using a testing library to type the password.
    }   

    enterCredentials(username: string, password: string): void {
        console.log(`Typing username: "${username}" with password: "${this.usernameInputSelector}"`);
        console.log(`typing "${password}" into the input field with selector: ${this.passwordInputSelector}`);
    }

    clickLoginButton(): void {
        console.log(`Clicking the login button with selector: ${this.loginButtonSelector}`);
        // Here you would typically have code to interact with the login button, e.g., using a testing library to click the button.
    }

    performLogin(username: string, password: string): void {
        console.log(`Performing login with username: "${username}" and password: "${password}"`);

        this.navigate("/login"); // Navigate to the login page
        this.waitForPageLoad(); // Wait for the page to load before interacting with it
        this.typeUsername(username);
        this.typePassword(password);
        this.enterCredentials(username, password);
        this.clickLoginButton();
        console.log(`Login process completed for user: "${username}"`);

    }

}

const loginPageDemo = new LoginPage("https://omnipizza-frontend.onrender.com/");
loginPageDemo.performLogin("admin", "password123");