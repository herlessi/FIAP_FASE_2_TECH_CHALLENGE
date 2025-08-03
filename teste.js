//extraio a promise
const { promise, resolve, reject } = Promise.withResolvers();


// Later in your code, or in a different function/event handler
// you can resolve or reject the promise:
setTimeout(() => {
  resolve("Data fetched successfully!");
}, 3000);

// Or, if an error occurs:
// reject(new Error("Failed to fetch data."));

promise.then((value) => {
  console.log(value); // "Data fetched successfully!"
}).catch((error) => {
  console.error(error);
});