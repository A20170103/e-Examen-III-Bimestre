document.writeln ("EJER 1 <br>")
for (let i = 0; i < 5; i++) {
    document.writeln ("Monos - ")
}

document.writeln ("<br> EJER 2 <br>")
for (let i = 0; i < 10; i++) {
    document.writeln ("D ,")
}

document.writeln ("<br> EJER 3 <br>")
for (let i = 1; i <= 8 ;i++) {
    document.writeln (i*3 + " - ")
}

document.writeln ("<br> EJER 4 <br>")
for (let i = 1; i <= 7 ;i++) {
    document.writeln (i*7 + " ")
}
document.writeln ("<br> EJER 5 <br>")
for (let i = 1; i <= 10 ;i++) {
    document.writeln (i*6 + "<br>")
}

document.writeln ("<br> EJER 6 <br>")
let cant_num1 =prompt ("¿Cuántos números quieres?")
let primer_num =prompt ("¿Cuál quieres que sea el primer número?")
for (let i =1 ; i <= cant_num1 ;i++) {
    document.writeln (i+1 + "<br>")
}


document.writeln ("<br> EJER 7 <br>")
document.writeln ("<br> Muestra la lista de x números donde x es un número entero ingresado por el usuario usando p de un múltiplo y donde y también es un número entero ingresado por el usuario con un p <br>")
let cant_num =prompt ("¿Cuántos múltiplos quieres?")
let multi =prompt ("¿Múltiplos de qué número?")
for (let i = 1; i <= cant_num ;i++) {
    document.writeln (i*multi + "<br>")
}