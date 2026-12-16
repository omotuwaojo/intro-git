//asynchronous / Synchronous
// what is Synchronous? 

console.log("welcome1")
console.log("welcome2")
console.log("welcome3")


// asynchronous

console.log("welcome1")

setTimeout(() => {
    console.log("welcome2")

},2000);

console.log("welcome3")


// promises, async/await and error handling 
// what is promises?
// Promises are objects that represent the eventual completion or failure of an asynchronous operation and its resulting value.

// example of promises

const promise = new Promise((resolve, reject) => {
    // Simulate an asynchronous operation
    setTimeout(() => {
        const balance = 20000; // Change this to false to simulate an error
        if (balance === 20000) {
            resolve("transaction successfully!");
        } else {
            reject("insufficient balance");
        }
    }, 2000);
});

promise
    .then((result) => {
        console.log(result); // Handle the successful result
    })
    .catch((error) => {
        console.error(error); // Handle the error
    })
    .finally(() => {
        console.log("Operation finished."); // This will run regardless of success or failure
    }
);


// async/await

// async/await is a syntactic sugar built on top of promises that allows you to write asynchronous code in a more synchronous manner.

// example of async/await

async function fetchData() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com');
        const data = await response.json();
        console.log(data);
    } catch (error) {
        console.error(error);
    }
}

async function fetchDataWithErrorHandling() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts');
        if (!response.ok) {
            throw new Error(`error status code: ${response.status}`);
        }
        const data = await response.json();
        console.log(data);
    } catch (error) {
        console.error('Error fetching data:', error);
    }
}

// using try/catch with finally block for error handling

async function fetchDataWithFinally() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts');
        if (!response.ok) {
            throw new Error(`error status code: ${response.status}`);
        }
        const data = await response.json();
        console.log(data);
    } catch (error) {
        console.error('Error fetching data:', error);
    } finally {
        console.log('Operation finished.');
    }
}
