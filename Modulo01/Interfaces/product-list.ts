export interface TestCase {
    id: number;
    tittle: string;
    status: 'passed' | 'failed' | 'skipped'; //Union Type
    duration: number;
}

export interface TestRunResponse {
    status: number;
    suite: string;
    data: TestCase[];
    pagination: {
        page: number;
        totalPages: number;
    }; 

}

function fecthTestRunReport(): TestRunResponse {
    return {
        status: 200,
        suite: "Login Tests",
        data: [
            { id: 101, 
                tittle: "Login with valid credentials", 
                status: "passed", 
                duration: 820 },
            { id: 102, 
                tittle: "Login with invalid credentials", 
                status: "failed",
                duration: 640 }
        ],
        pagination: {
            page: 1,
            totalPages: 1
        }
    }
}

const report = fecthTestRunReport();

report.data.forEach(testCase => {
console.log(`Test Case ID: ${testCase.id}`);
console.log(`Title: ${testCase.tittle}`);
console.log(`Status: ${testCase.status}`);
console.log(`Duration: ${testCase.duration}ms`)
});


const failedTest = report.data.filter(
    (testCase) => testCase.status === "failed"
);

console.table(failedTest);

const testCaseFind = report.data.find(
    (testCase) => testCase.id === 102
);
console.log(testCaseFind);

const allPassed = report.data.every(
    (testCase) => testCase.status === "passed"
);
console.log(`All tests passed: ${allPassed}`);  

const someFailed = report.data.some(
    (testCase) => testCase.status === "failed"
);
console.log(`Some tests failed: ${someFailed}`);


const totalDuration = report.data.reduce(
    (total, testCase) => total + testCase.duration, 0
);
console.log(`Total duration of all tests: ${totalDuration} ms`);

const averageDuration = totalDuration / report.data.length;
console.log(`Average duration of all tests: ${averageDuration} ms`);