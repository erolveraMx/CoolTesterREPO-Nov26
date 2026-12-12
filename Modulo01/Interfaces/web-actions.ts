export interface WebActions {
    clickElement(selector: string): void;
    //waitForElement(selector: string, timeout?: number): void;
    getElementText(selector: string): string;
    isElementVisible(selector: string): boolean;
}