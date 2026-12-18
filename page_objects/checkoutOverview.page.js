load('base.page.js')

function CheckoutOverviewPage(page) {
    BasePage.call(this, page)
    this.lblTitle = '[data-test="title"]'
    this.btnCancel = '[data-test="cancel"]'
    this.btnContinue = '[data-test="finish"]'
}
extendBasePage(CheckoutOverviewPage)

CheckoutOverviewPage.prototype.validatePageTitle = function () {
    this.expectText(this.lblTitle, 'Checkout: Overview')
}

CheckoutOverviewPage.prototype.validatePageUrl = function () {
    this.expectUrl('https://www.saucedemo.com/checkout-step-two.html')
}

CheckoutOverviewPage.prototype.clickBtnCancel = function () {
    this.click(this.btnCancel)
}

CheckoutOverviewPage.prototype.clickBtnContinue = function () {
    this.click(this.btnContinue)
}
