function multiplicarNumeros() {
    const num1 = document.getElementById('numero1').value;
    const num2 = document.getElementById('numero2').value;
    const resultadoDiv = document.getElementById('resultado');
    const errorDiv = document.getElementById('error-message');

    // Ocultar mensaje de error
    errorDiv.style.display = 'none';
    resultadoDiv.textContent = ''; // Limpiar resultado anterior

    // Validar si los campos están vacíos o no son números
    if (num1 === '' || num2 === '' || isNaN(num1) || isNaN(num2)) {
        errorDiv.style.display = 'block';
        return;
    }

    // Convertir los valores a números (pueden ser decimales)
    const numero1 = parseFloat(num1);
    const numero2 = parseFloat(num2);

    // Realizar la multiplicación
    const producto = numero1 * numero2;

    // Mostrar el resultado
    resultadoDiv.textContent = `Resultado: ${producto}`;
}