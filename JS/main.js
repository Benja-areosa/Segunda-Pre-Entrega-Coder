const totalTicket = parseFloat(prompt('Total del ticket: '));
let amigos;
let esInválido;    

do {
    amigos = parseInt(prompt('Cantidad de amigos: '));
    esInválido = amigos <= 0 || isNaN(amigos);  

    if (esInválido) {
        alert('Por favor, ingrese un número válido de amigos (mayor que 0).');
    }
} while (esInválido);

const montoPorPersona = totalTicket / amigos;

console.log(totalTicket);
console.log(amigos);
console.log(montoPorPersona);

for (let i = 1; i <= amigos; i++) {
    const loQuePuso = parseFloat(prompt(`Amigo ${i}:  ¿Cuánto puso?`));

    if (loQuePuso < montoPorPersona) {
        console.log(`Amigo ${i} puso menos de lo que le correspondía. Le falta: ${montoPorPersona - loQuePuso}`);
    }
    else if (loQuePuso > montoPorPersona) {
        console.log(`Amigo ${i} puso más de lo que le correspondía. Le sobra: ${loQuePuso - montoPorPersona}`);
    }
    else {
        console.log(`Amigo ${i} puso exactamente lo que le correspondía. ¡Gracias!`);
    }
}