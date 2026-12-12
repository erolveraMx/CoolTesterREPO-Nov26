const baseUrl: string = "https://omnipizza-frontend.onrender.com/";
console.log(`The base URL is: ${baseUrl}`);

//enum is a constant variable that can be used to define a set of named values
enum Markert {
MX = "MX",
US = "US",
EU = "EU",
JP = "JP",
SA = "SA",
ES = "ES"
}

const selectMarket: Markert = Markert.MX;

console.log(`The selected market is: ${selectMarket}`);

const pizzaPrice: number= 240;
const quantity: number = 3;
const subtotal: number = pizzaPrice * quantity;

const isCheckoutEnabled: boolean = subtotal > 0;
console.log(`The ${selectMarket} subtotal is: ${subtotal}`);
console.log(`Checkout is enabled: ${isCheckoutEnabled}`);

const marketCodes: string[] = ["MX", "US", "EU", "JP", "SA", "ES"];
console.log(`The length of codes is ${marketCodes.length} and the first available market codes are: ${marketCodes[0]}`);

console.log(`The available market codes are: ${marketCodes.join(", ")}`);

for(let i = 0; i < marketCodes.length; i++) {
    console.log(`The market code at index ${i+1} is: ${marketCodes[i]}`);
}

marketCodes.forEach((code, index) => {
    console.log(`The market code FOREACH at index ${index+1} is: ${code}`);
});

for(const code of marketCodes) {
    console.log(`The market code FOR OF is: ${code}`);
}

// TUPLA o tupple is a fixed-length array that can contain different types of values
const pizzaOrder: [string, number, boolean] = ["Pepperoni", 2, true];
console.log(`The pizza order is: ${pizzaOrder[0]} with quantity ${pizzaOrder[1]} and is it a special order? ${pizzaOrder[2]}`);     

let httpResponse: [number, string][] = [
[200, "OK"],
[201, "Created"],
[400, "Bad Request"],
[401, "Unauthorized"],
[403, "Forbidden"],
[404, "Not Found"],
[500, "Internal Server Error"]
];

httpResponse.forEach(([code, message], index) => {
    console.log(`The HTTP #${index+1} response code is: ${code} and the message is: ${message}`);
});