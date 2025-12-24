const passwordInput = document.getElementById('password');
const checkBtn = document.getElementById('check-btn');
const strengthText = document.getElementById('strength');
const adviceText = document.getElementById('advice');

checkBtn.addEventListener('click', () => {
  const password = passwordInput.value;
  const strength = getPasswordStrength(password);
  strengthText.innerText = `Strength: ${strength.level}`;
  adviceText.innerText = strength.advice;
});

function getPasswordStrength(password) {
  let level = 'Weak';
  let advice = 'Use at least 8 characters including uppercase, lowercase, numbers, and symbols.';
  
  const hasUpper = /[A-Z]/.test(password);
  const hasLower = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSymbol = /[!@#$%^&*(),.?":{}|<>]/.test(password);

  if(password.length >= 12 && hasUpper && hasLower && hasNumber && hasSymbol){
    level = 'Strong';
    advice = 'Excellent! Your password is very strong.';
  } else if(password.length >= 8 && hasUpper && hasLower && (hasNumber || hasSymbol)){
    level = 'Medium';
    advice = 'Good! Try adding symbols or numbers for extra security.';
  }

  return { level, advice };
}

