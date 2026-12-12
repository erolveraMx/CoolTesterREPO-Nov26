console.log("Hello World!");

const environment: string = "QA";

console.log("The current environment is: " + environment); 

console.log(`The current environment is: ${environment}`);

let TestRun: number = 0;

console.log(`The current test run is: ${TestRun}`);
TestRun++;

console.log(`The current test run is: ${TestRun}`);
console.log(`Node: ${process.version}`);