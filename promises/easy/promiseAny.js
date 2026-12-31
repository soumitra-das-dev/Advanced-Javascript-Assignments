// Problem Description – promiseAny(promises)

// You are required to implement a function named promiseAny that accepts an array of Promises. 
// The function should return a new Promise that resolves immediately when any one of the input promises resolves successfully. 
// If all the promises reject, the returned Promise should reject with an error.
function promiseAny(promises) {
    return new Promise(async (res, rej) => {
        if (!Array.isArray(promises)) { rej(new TypeError("not an array")); return; }
        if (!promises.length) { rej(new Error("Empty iterable")); return; }

        let rejected = 0;
        promises.forEach((p) => {
            Promise.resolve(p)
                .then(res)
                .catch(_ => {
                    rejected++;

                    if (rejected == promises.length)
                        rej(new Error("All promises were rejected"))
                })
        })
    })
}

module.exports = promiseAny;
