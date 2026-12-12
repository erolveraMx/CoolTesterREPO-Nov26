export class BasePage {
    /// visibility of the page

    protected _baseUrl: string;
    private _timeout: number = 30_000;

    constructor(baseUrl: string) {
        this._baseUrl = baseUrl;
    }

    // Getters and Setters --- Accessor && Muttator
    get baseUrl(): string {
        return this._baseUrl;
    }
    get timeout(): number {
        return this._timeout;
    }

    set timeout(timeValue: number) {
        if (timeValue < 0) {
            throw new Error("Timeout value cannot be negative.");
        }
        this._timeout = timeValue;
        console.log(`Timeout value set to: ${this._timeout} milliseconds`);
    }

    navigate(path: string): void {
        console.log(`Navigating to: ${this._baseUrl}${path}`);
    }
    waitForPageLoad(): void {
        console.log(`Waiting for page to load with a timeout of ${this._timeout} milliseconds...`);
    }   

    //this is an arrow function that uses the 'this' keyword to access the class properties
    navigateArrow = (path: string): void => {
        console.log(`Arrow Function: Navigating to: ${this._baseUrl}${path}`);
    }   

}


// const basePageDemo = new BasePage("https://omnipizza-frontend.onrender.com/");

// console.log(`Base URL is: ${basePageDemo.baseUrl}`);
// basePageDemo.navigate("checkout");
// basePageDemo.waitForPageLoad();