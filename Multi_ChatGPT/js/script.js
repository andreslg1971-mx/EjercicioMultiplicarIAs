const numA = document.getElementById('numA');
const numB = document.getElementById('numB');
const multiplyBtn = document.getElementById('multiplyBtn');
const clearBtn = document.getElementById('clearBtn');
const resultBox = document.getElementById('resultBox');
const resultValue = document.getElementById('resultValue');
const info = document.getElementById('info');
const error = document.getElementById('error');

function showError(msg){
  error.textContent = msg || 'Introduce valores válidos en ambos campos.';
  error.style.display = 'block';
  resultBox.style.display = 'none';
}
function hideError(){ error.style.display = 'none'; }

function multiply(){
  hideError();
  const a = numA.value;
  const b = numB.value;

  if(a === '' || b === ''){
    showError('Ambos campos deben contener un número.');
    return;
  }

  const na = Number(a);
  const nb = Number(b);
  if(!isFinite(na) || !isFinite(nb)) {
    showError('Los valores deben ser números finitos.');
    return;
  }

  const product = na * nb;
  resultValue.textContent = product;
  info.textContent = `${na} × ${nb}`;
  resultBox.style.display = 'flex';
}

multiplyBtn.addEventListener('click', multiply);
clearBtn.addEventListener('click', ()=>{
  numA.value = '';
  numB.value = '';
  resultBox.style.display = 'none';
  hideError();
  numA.focus();
});

// Permitir Enter para calcular
[numA, numB].forEach(el => el.addEventListener('keydown', (e)=>{
  if(e.key === 'Enter') multiply();
}));
