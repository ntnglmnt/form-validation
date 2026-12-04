const emailInput = document.getElementById('email');
const emailError = document.getElementById('email-error')


emailInput.addEventListener('input', validateEmail)
emailInput.addEventListener('blur', validateEmail)


function validateEmail() {
    console.log(JSON.stringify(emailInput.value))

    if (emailInput.validity.valid) {

        emailError.textContent = 'Email accepted'
    }
    else if (emailInput.validity.valueMissing) {
        emailError.textContent = 'Please enter an email address'
    }
    else {
        emailError.textContent = 'Invalid email'
    }
}