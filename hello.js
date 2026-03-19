// Hello World in JavaScript
console.log("Hello from ubuntu-dev! 👾");

// Simple function
function greet(name) {
    return `Xin chào ${name}! Chào mừng đến với GitHub.`;
}

// Example usage
const message = greet("hdu");
console.log(message);

// Export for module usage
module.exports = {
    greet,
    version: "1.0.0"
};