const emailInput = document.getElementById('email');
const emailError = document.getElementById('email-error')

emailInput.addEventListener('input', function () {
    
    console.log(JSON.stringify(emailInput.value))

    if (emailInput.validity.valid) {
        
        emailError.textContent = 'Email accepted'
    }
    else {
        emailError.textContent = 'Invalid email'
    }
});