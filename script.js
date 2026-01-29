const display = document.getElementById('display');
const buttonsContainer = document.getElementById('buttons');
const toggleModeBtn = document.getElementById('toggleMode');
const toggleThemeBtn = document.getElementById('toggleTheme');
const calculator = document.querySelector('.calculator');

let currentInput = '0';
let operator = null;
let previousInput = null;
let scientificMode = false;

// Update display to show expression + current input
function updateDisplay() {
  if (previousInput !== null && operator !== null) {
    display.textContent = `${previousInput} ${operator} ${currentInput}`;
  } else {
    display.textContent = currentInput;
  }
}

// Clear everything
function clearAll() {
  currentInput = '0';
  previousInput = null;
  operator = null;
}

// Handle numbers
function handleNumber(number) {
  if (currentInput === '0') currentInput = number;
  else currentInput += number;
}

// Handle operators
function handleOperator(op) {
  if (previousInput !== null && operator !== null) {
    calculate(); // evaluate previous operation
  }
  operator = op;
  previousInput = currentInput;
  currentInput = '0';
  updateDisplay();
}

// Calculate result
function calculate() {
  if (previousInput === null || operator === null) return;

  let result;
  const prev = parseFloat(previousInput);
  const current = parseFloat(currentInput);

  switch (operator) {
    case '+': result = prev + current; break;
    case '-': result = prev - current; break;
    case '*': result = prev * current; break;
    case '/': result = current === 0 ? 'Error' : prev / current; break;
    default: return;
  }

  currentInput = result.toString();
  operator = null;
  previousInput = null;
  updateDisplay();
}

// Scientific functions
function handleScientific(action) {
  let num = parseFloat(currentInput);
  switch(action) {
    case 'sin': currentInput = Math.sin(num).toString(); break;
    case 'cos': currentInput = Math.cos(num).toString(); break;
    case 'tan': currentInput = Math.tan(num).toString(); break;
    case 'log': currentInput = Math.log10(num).toString(); break;
    case 'ln': currentInput = Math.log(num).toString(); break;
    case 'sqrt': currentInput = Math.sqrt(num).toString(); break;
    case 'exp': currentInput = Math.exp(num).toString(); break;
    case 'fact': currentInput = factorial(num).toString(); break;
    case 'pi': currentInput = Math.PI.toString(); break;
    case 'e': currentInput = Math.E.toString(); break;
  }
  updateDisplay();
}

// Factorial
function factorial(n) {
  if (n < 0) return 'Error';
  if (n === 0 || n === 1) return 1;
  let f = 1;
  for (let i = 2; i <= n; i++) f *= i;
  return f;
}

// Handle button clicks
buttonsContainer.addEventListener('click', e => {
  const target = e.target;
  if (!target.matches('button')) return;

  if (target.dataset.number) handleNumber(target.dataset.number);
  else if (target.dataset.action) {
    const action = target.dataset.action;

    switch(action) {
      case 'clear': clearAll(); break;
      case 'sign': currentInput = (parseFloat(currentInput) * -1).toString(); break;
      case 'percent': currentInput = (parseFloat(currentInput)/100).toString(); break;
      case 'operator': handleOperator(target.dataset.value); break;
      case 'equals': calculate(); break;
      default:
        if(scientificMode) handleScientific(action); // scientific functions
        break;
    }
  }
  updateDisplay();
});

// Toggle scientific mode
toggleModeBtn.addEventListener('click', () => {
  scientificMode = !scientificMode;
  if(scientificMode){
    toggleModeBtn.textContent = "Standard Mode";
    addScientificButtons();
  } else {
    toggleModeBtn.textContent = "Scientific Mode";
    removeScientificButtons();
  }
});

// Toggle light/dark mode
toggleThemeBtn.addEventListener('click', () => {
  if(calculator.classList.contains('light')){
    calculator.classList.remove('light');
    calculator.classList.add('dark');
    toggleThemeBtn.textContent = "Light Mode";
  } else {
    calculator.classList.remove('dark');
    calculator.classList.add('light');
    toggleThemeBtn.textContent = "Dark Mode";
  }
});

// Add scientific buttons
function addScientificButtons(){
  const sciButtons = [
    {label: 'sin', action: 'sin'},
    {label: 'cos', action: 'cos'},
    {label: 'tan', action: 'tan'},
    {label: 'log', action: 'log'},
    {label: 'ln', action: 'ln'},
    {label: '√', action: 'sqrt'},
    {label: 'x!', action: 'fact'},
    {label: 'e', action: 'e'},
    {label: 'π', action: 'pi'},
    {label: 'exp', action: 'exp'}
  ];
  sciButtons.forEach(btn => {
    const button = document.createElement('button');
    button.textContent = btn.label;
    button.dataset.action = btn.action;
    buttonsContainer.prepend(button);
  });
}

// Remove scientific buttons
function removeScientificButtons(){
  const sciButtons = ['sin','cos','tan','log','ln','sqrt','fact','e','pi','exp'];
  sciButtons.forEach(action => {
    const button = buttonsContainer.querySelector(`button[data-action="${action}"]`);
    if(button) button.remove();
  });
}

// Keyboard support
document.addEventListener('keydown', e => {
  if(e.key >= '0' && e.key <= '9') handleNumber(e.key);
  else if(e.key === '.') handleNumber('.');
  else if(['+','-','*','/'].includes(e.key)) handleOperator(e.key);
  else if(e.key === 'Enter') calculate();
  else if(e.key === 'Backspace') currentInput = currentInput.slice(0,-1) || '0';
  else if(e.key === '%') currentInput = (parseFloat(currentInput)/100).toString();
  updateDisplay();
});

updateDisplay();
