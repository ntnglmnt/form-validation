const form = document.getElementById('validation-form')
form.addEventListener('submit', (event) => {
    event.preventDefault();
    validateEmail()
    validateCountry()
} )