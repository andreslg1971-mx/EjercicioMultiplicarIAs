function multiplicar() {
  const num1 = parseFloat(document.getElementById('numero1').value);
  const num2 = parseFloat(document.getElementById('numero2').value);
  const resultado = num1 * num2;

  if (!isNaN(resultado)) {
    document.getElementById('resultado').textContent = `Resultado: ${resultado}`;
  } else {
    document.getElementById('resultado').textContent = 'Por favor ingresa dos números válidos.';
  }
}