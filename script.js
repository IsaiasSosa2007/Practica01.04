// Declara un array que vamos a llamar “clasificaciones” con los siguientes valores:
// 1) Ana, Osvaldo, Raúl, Celia, María, Antonio
// (vamos a suponer que es el orden de clasificación de un concurso, en un momento dado)
// 2)  Imprime la clasificación actual
// 3) Antes de comenzar la carrera se solicita que se ordenen alfabéticamente según su nombre
// El concurso continua, y se van modificando esas posiciones anteriores. Debemos cambiar en el array:
// 4) Raul es descalificado y se elimina del concurso
// 5) Delante de Ana y  Osvaldo se clasifican dos nuevos concursantes: Roberto y Amaya, en ese orden
// 6) Hay una nueva participante que se suma al final de la lista: Marta
// 7) Ocurre un imprevisto y se invierte el orden de los concursantes
// 8) Imprime la clasificación actualizada y menciona en un h1 a quien ganó
let clasificaciones=["Ana", "Osvaldo", "Raúl", "Celia", "María", "Antonio"];
let clasificacionesCopia=clasificaciones.slice();
clasificacionesCopia.sort();
document.writeln(`<p>Participantes: <br></p>`)
for(let i=0;i<clasificacionesCopia.length;i++){
    document.writeln(`<p>${clasificacionesCopia[i]}</p>`)
}
clasificacionesCopia.pop();
clasificacionesCopia=clasificaciones.slice(3,6)
clasificacionesCopia.unshift(clasificaciones[0],clasificaciones[1]);
clasificacionesCopia.unshift("Amaya");
clasificacionesCopia.unshift("Roberto");
clasificacionesCopia.push("Marta");
clasificacionesCopia.reverse();
document.writeln(`<p>Clasificacion actualizada: <br></p>`)
for(let i=0;i<clasificacionesCopia.length;i++){
    document.writeln(`<p>${clasificacionesCopia[i]}</p>`)
}
document.writeln(`<h1>${clasificacionesCopia[0]} ganó<br></h1>`)