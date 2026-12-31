// Problem Description – once(fn)
//
// You are required to implement a wrapper function named once that accepts a
// callback-based asynchronous function `fn`.
// The wrapper should ensure that `fn` is executed only on the first call.
// Any subsequent calls should not re-execute `fn` and should instead invoke
// the callback with the same result (or error) from the first invocation.

function once(fn) {
    let invoked = false;
    let completed = false;
    let result;
    let callbacks = [];
    return function (...args) {
        const callback = args.pop();

        if (completed) {
            callback(...result);
            return;
        }

        callbacks.push(callback);

        if (invoked) return;
        invoked = true;

        fn(...args, (err, data) => {
            result = [err, data];

            completed = true;

            callbacks.forEach(cb => {
                cb(err, data)
            })

            callbacks = []
        })

    }
}

module.exports = once;
