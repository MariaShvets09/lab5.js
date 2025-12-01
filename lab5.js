'use strict';

// 1 — context
function makeUser(name) {
    return {
        name,
        say() {
            return this.name;
        }
    };
}

const u1 = makeUser('Anna');
const u2 = makeUser('Maria');

console.log(u1.say());
console.log(u2.say());


// 2 — chaining
function calc(x) {
    return {
        add(n) {
            x += n;
            return this;
        },
        mul(n) {
            x *= n;
            return this;
        },
        val() {
            return x;
        }
    };
}

console.log(
    calc(5).add(3).mul(2).val()
);


// 3 — simple closure
function counter(start = 0) {
    let n = start;
    return () => ++n;
}

const c1 = counter();
const c2 = counter(10);

console.log(c1());
console.log(c1());
console.log(c2());


// 4 — closure recursive sum
function sum(n) {
    return function next(x) {
        if (x === undefined) return n;
        return sum(n + x);
    };
}

console.log(
    sum(3)(4)(5)()
);


// 5 — logger via closure
function logger(prefix) {
    return msg => console.log(prefix + ': ' + msg);
}

const info = logger('INFO');
const err = logger('ERR');

info('loaded');
err('fail');


// 6 — functor / chaining with closures
function box(x) {
    return {
        map(fn) {
            return box(fn(x));
        },
        val() {
            return x;
        }
    };
}

console.log(
    box(4).map(n => n + 3).map(n => n * 2).val()
);