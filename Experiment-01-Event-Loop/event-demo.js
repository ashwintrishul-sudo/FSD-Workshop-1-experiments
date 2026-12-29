const EventEmitter = require('events');

// Create a custom EventEmitter object
const myEmitter = new EventEmitter();

// Register the greet event
myEmitter.on('greet', (name) => {
    console.log(`Hello, ${name}!`);
});

// Register the exit event
myEmitter.on('exit', (code) => {
    console.log(`Exit event received with code ${code}.`);
});

// Trigger custom events
myEmitter.emit('greet', 'Student');
myEmitter.emit('exit', 0);

// Simulate button click events
const button = new EventEmitter();

button.on('click', () => {
    console.log('Listener 1: button clicked');
});

button.on('click', () => {
    console.log('Listener 2: update interface');
});

button.emit('click');

// Demonstrate Node.js Event Loop
console.log('1. Synchronous start');

process.nextTick(() => {
    console.log('2. process.nextTick callback');
});

setTimeout(() => {
    console.log('3. setTimeout callback');
}, 0);

setImmediate(() => {
    console.log('4. setImmediate callback');
});

console.log('5. Synchronous end');