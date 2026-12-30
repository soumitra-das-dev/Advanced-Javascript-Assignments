// Problem Description – Custom Implementation of Promise.all

// You are required to implement your own version of Promise.all without using the built-in method. 
// The function should accept an array of values that may include Promises or plain constants. 
// It must resolve with an array of results in the same order once all inputs resolve, or reject immediately if any input rejects.
function promiseAll(promises) {
    return new Promise(async (res, rej) => {
        if (!Array.isArray(promises)) { rej(new TypeError("not an array")); return; }
        if (!promises.length) { res([]); return; }

        const results = [];
        let completed = 0;

        console.log(promises, Array.isArray(promises))
        promises.forEach((p, i) => {
            Promise.resolve(p).then(r => {
                results[i] = r;
                completed++;

                if (completed == promises.length)
                    res(results)
            }).catch(rej)
        })
    })
}

module.exports = promiseAll;
