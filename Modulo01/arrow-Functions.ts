//Arrow Functions (Functiones Flecha) o anonimas   

export  const isSuccessCode = (code: number): boolean => code >= 200 && code < 300;

const getStatusMessage = (code: number): string => {
    if (code >= 200 && code < 300) {
        return "Success";
    } 
    if (code >= 400 && code < 500) {
        return "Client Error";
    }
    return "Not Found";
};

console.log(`Is 200 a success code? ${isSuccessCode(200)}`);
console.log(`Is 404 a success code? ${isSuccessCode(404)}`);
console.log(`Status message for 200: ${getStatusMessage(200)}`);
console.log(`Status message for 404: ${getStatusMessage(504)}`);