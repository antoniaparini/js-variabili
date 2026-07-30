/** Creare una pagina HTML con un file JavaScript esterno,
Inserire un messaggio alternativo con <noscript>,
Crea tre variabili per nome, eta e lavoro,
Crea un testo che dica "Mi chiamo [n], ho [eta] anni e la mia professione è [lavoro]", costruito sia con concatenazione sia con template literal. Stampa in console il testo che hai prodotto.
Crea un piccolo calcolo numerico e stampa in console il risultato.

 */
/**
 * Testo con console log
 * console.log('Antonella');
 */


// 1. Definizione delle variabili
let nome = "Antonella";
let eta = 55;
let lavoro = "Digital marketing Mngr";

// 2. Concatenazione
let testoConcatenazione = "Mi chiamo " + nome + ", ho " + eta + " anni e la mia professione è " + lavoro;
console.log("Metodo Concatenazione:");
console.log(testoConcatenazione);

// 3. Template literal
let testoTemplateLiteral = `Mi chiamo ${nome}, ho ${eta} anni e la mia professione è ${lavoro}`;
console.log("Metodo Template Literal:");
console.log(testoTemplateLiteral);

