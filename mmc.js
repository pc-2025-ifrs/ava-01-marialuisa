function calcularMDC(a, b) {
    while (b !== 0) {
        let temp = b;
        b = a % b;
        a = temp;
    }
    return a;
}

function calcularMMC(...numeros) {
    if (numeros.length === 0) return 0;
    if (numeros.length === 1) return numeros[0];
    
    let resultado = numeros[0];
    
    for (let i = 1; i < numeros.length; i++) {
        resultado = (resultado * numeros[i]) / calcularMDC(resultado, numeros[i]);
    }
    
    return resultado;
}

console.log(calcularMMC(12, 18));
