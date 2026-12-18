load('base.page.js')

function CheckoutYourInfoPage(page) {
    BasePage.call(this, page)
    this.lblTitle = '[data-test="title"]'
    this.btnCancel = '[data-test="cancel"]'
    this.btnContinue = '[data-test="continue"]'
    this.txtFirstName = '[data-test="firstName"]'
    this.txtLastName = '[data-test="lastName"]'
    this.txtZipCode = '[data-test="postalCode"]'
    this.msgError = '.error-message-container'
}
extendBasePage(CheckoutYourInfoPage)

CheckoutYourInfoPage.prototype.validatePageTitle = function () {
    this.expectText(this.lblTitle, 'Checkout: Your Information')
}

CheckoutYourInfoPage.prototype.validatePageUrl = function () {
    this.expectUrl('https://www.saucedemo.com/checkout-step-one.html')
}

CheckoutYourInfoPage.prototype.clickBtnCancel = function () {
    this.click(this.btnCancel)
}

CheckoutYourInfoPage.prototype.clickBtnContinue = function () {
    this.click(this.btnContinue)
}

CheckoutYourInfoPage.prototype.validateTxtFirstNameEmpty = function () {
    expect(this.getValue(this.txtFirstName)).toBe('')
}

CheckoutYourInfoPage.prototype.validateTxtLastNameEmpty = function () {
    expect(this.getValue(this.txtLastName)).toBe('')
}

CheckoutYourInfoPage.prototype.validateTxtZipCodeEmpty = function () {
    expect(this.getValue(this.txtZipCode)).toBe('')
}

CheckoutYourInfoPage.prototype.fillTextFields = function (firstName, lastName, zipCode) {
    this.type(this.txtFirstName, firstName)
    this.type(this.txtLastName, lastName)
    this.type(this.txtZipCode, zipCode)
    expect(this.getValue(this.txtFirstName)).toBe(firstName)
    expect(this.getValue(this.txtLastName)).toBe(lastName)
    expect(this.getValue(this.txtZipCode)).toBe(zipCode)
}

CheckoutYourInfoPage.prototype.fillTxtFirstName = function (firstName) {
    this.type(this.txtFirstName, firstName)
}

CheckoutYourInfoPage.prototype.fillTxtLastName = function (lastName) {
    this.type(this.txtLastName, lastName)
}

CheckoutYourInfoPage.prototype.validateFirstNameRequiredMessage = function () {
    this.expectText(this.msgError, 'Error: First Name is required')
}

CheckoutYourInfoPage.prototype.validateLastNameRequiredMessage = function () {
    this.expectText(this.msgError, 'Error: Last Name is required')
}

CheckoutYourInfoPage.prototype.validateZipCodeRequiredMessage = function () {
    this.expectText(this.msgError, 'Error: Postal Code is required')
}
