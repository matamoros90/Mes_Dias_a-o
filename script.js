const mes = parseInt(prompt("Ingrese el número del mes(1 al 12)"));
const año = parseInt(prompt("Ingresa el año (Eje. 2025"));
const nombreMeses = ["enero","febrero","marzo","abril","mayo","junio",
                     "julio","agosto","septiembre","octubre","noviembre","diciembre"];
const diasporMes = [31, 28, 31,30,31,30,31,31,30,31,30,31];

//Ajustamos febrero si es año bisiesto
if(mes===2&&((año%100!==0)||(año%400===0))){
    diasporMes[1]=29
}

if(mes>=1 && mes<=12) {
    const nombre = nombreMeses[mes -1];
    const dias= diasporMes[mes -1];
    alert(`${nombre} tiene ${dias} días.`);
} else {
    alert("Mes inválido. Ingresa un número entre 1 y 12");
}