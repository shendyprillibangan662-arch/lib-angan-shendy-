// Calculator helper used by calculator.html
window.calculate = function(a, b, op){
    switch(op){
        case '+': return a + b;
        case '-': return a - b;
        case '*': return a * b;
        case '/': return a === 0 ? 'Error' : a/b;
        default: return b;
    }
};