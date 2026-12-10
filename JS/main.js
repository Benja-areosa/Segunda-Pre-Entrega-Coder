let totalTicket;
let esTicketInvalido;

do {
    totalTicket = parseFloat(prompt('Total del ticket: '));
    esTicketInvalido = totalTicket <= 0 || isNaN(totalTicket);

    if (esTicketInvalido) {
        alert('Por favor, ingrese un monto válido (mayor que 0).');
    }
} while (esTicketInvalido);


let amigos;
let esInvalido;    

do {
    amigos = parseInt(prompt('Cantidad de amigos: '));
    esInvalido = amigos <= 0 || isNaN(amigos);  

    if (esInvalido) {
        alert('Por favor, ingrese un número válido de amigos (mayor que 0).');
    }
} while (esInvalido);

const montoPorPersona = parseFloat((totalTicket / amigos).toFixed(2));

alert('Total del ticket: $' + totalTicket.toFixed(2) + ' entre ' + amigos + ' amigos.\nCada uno debe poner: $' + montoPorPersona.toFixed(2));

for (let i = 1; i <= amigos; i++) {
    const nombreAmigo = prompt(`Amigo ${i}, ¿cuál es tu nombre?`);

    let loQuePuso;
    let esMontoInvalido;

    do {
        loQuePuso = parseFloat(prompt(`${nombreAmigo}, ¿cuánto pusiste?`));
        esMontoInvalido = loQuePuso < 0 || isNaN(loQuePuso);

    if (esMontoInvalido) {
        alert('Por favor, ingrese un monto válido (mayor o igual a 0).');   
    }
    } while (esMontoInvalido);

    if (loQuePuso < montoPorPersona) {
        console.log(`${nombreAmigo} puso menos de lo que le correspondía. Le falta: $${(montoPorPersona - loQuePuso).toFixed(2)}`);
    }
    else if (loQuePuso > montoPorPersona) {
        console.log(`${nombreAmigo} puso más de lo que le correspondía. Le sobra: $${(loQuePuso - montoPorPersona).toFixed(2)}`);
    }
    else {
        console.log(`${nombreAmigo} puso exactamente lo que le correspondía. ¡Gracias!`);
    }
}