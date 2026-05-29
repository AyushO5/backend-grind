function Counter () {
    let count = 0 

    return function getCounter () {
        count++ ;
        console.log(count)
    }
}

const fn = Counter();

fn();
fn();


console.log("Start");

setTimeout(() => {
    console.log("Timeout");
}, 0);

Promise.resolve().then(() => {
    console.log("Promise");
});

console.log("End");