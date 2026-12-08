const countrySelect = document.getElementById('country')
const countryError = document.getElementById('country-error')

function validateCountry () {

    if (countrySelect.validity.valid) {
        countryError.textContent = 'Country selected'
    }
    else if (countrySelect.validity.valueMissing) {
        countryError.textContent = ' Please select a country'
    }
}


// function validateEmail() {
//     console.log(JSON.stringify(emailInput.value))

//     if (emailInput.validity.valid) {

//         emailError.textContent = 'Email accepted'
//     }
//     else if (emailInput.validity.valueMissing) {
//         emailError.textContent = 'Please enter an email address'
//     }
//     else {
//         emailError.textContent = 'Invalid email'
//     }
// }