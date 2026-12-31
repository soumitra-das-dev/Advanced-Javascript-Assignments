
// // Problem Description – Delayed Success (Sleep Wrapper)
// //
// // You are given a value and a delay time in milliseconds.
// // Your task is to implement delayResult(value, ms).
// //
// // The function must return a Promise that resolves with the given value
// // only after ms milliseconds.


function delayResult(value, ms) {
    let timerId;
    return new Promise((res) => {
        timerId = setTimeout(() => {
            res(value);
        }, ms);
    }).finally(() => clearTimeout(timerId));
}

module.exports = delayResult;