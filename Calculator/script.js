// получение эл-тов
const display = document.querySelector('.display');
const buttons = document.querySelectorAll('button');
const themeSwitch = document.getElementById('themeSwitch');

let currentInput = ''; 
let lastResult = '';   


function updateDisplay() {
  display.value = currentInput;
}

// Кликание кнопок
buttons.forEach(function(button) {
  button.addEventListener('click', function() {
    const value = button.textContent;

    handleInput(value);
    updateDisplay();
  });
});


// Работа элементов калькултора
function handleInput(value) {
  if(value === "C"){
    currentInput = '';
  } else if(value === "="){
     try {
        currentInput = eval(currentInput).toString();
        lastResult = currentInput;
      } catch {
        currentInput = 'Error';
      }
  } else if(value === "%"){
     currentInput = (parseFloat(currentInput) / 100).toString();
  } else if(value === "√"){
     if(currentInput >= 0){
     currentInput = Math.sqrt(parseFloat(currentInput)).toString();
     } else{
      currentInput = 'Error';
     }
     
  } else if(value === "±"){
     if (currentInput.startsWith('-')) {
        currentInput = currentInput.slice(1);
      } else {
        currentInput = '-' + currentInput;
      }
  } else if(value === "←"){
     currentInput = currentInput.slice(0, -1);
  } else {
    currentInput += value;
  }
}

// Клавиатура
document.addEventListener('keydown', (e) => {
  const key = e.key;


  const allowedKeys = ['0','1','2','3','4','5','6','7','8','9','.','+','-','*','/'];

  if (allowedKeys.includes(key)) {
    currentInput += key;
  } else if (key === 'Enter') {
    handleInput('=');
  } else if (key === 'Backspace') {
    handleInput('←');
  } else if (key === 'Escape') {
    handleInput('C');
  }

  updateDisplay();
});

// Nigth/Day change
themeSwitch.addEventListener('change', function() {
  document.body.classList.toggle('dark');
});

