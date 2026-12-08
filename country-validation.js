const countrySelect = document.getElementById('country')
const countryError = document.getElementById('country-error')

countrySelect.addEventListener('change', validateCountry)
countrySelect.addEventListener('blur', validateCountry)


function validateCountry () {

    if (countrySelect.validity.valid) {
        countryError.textContent = 'Country selected'
    }
    else if (countrySelect.validity.valueMissing) {
        countryError.textContent = ' Please select a country'
    }
}


