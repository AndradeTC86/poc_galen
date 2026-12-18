load('base.page.js')

function CheckoutCompletePage(page) {
    BasePage.call(this, page)
    this.lblTitle = '[data-test="title"]'
    this.btnBackHome = '[data-test="back-to-products"]'
    this.msgHeader = '.complete-header'
    this.msgOrder = '.complete-text'
}
extendBasePage(CheckoutCompletePage)

CheckoutCompletePage.prototype.validatePageTitle = function () {
    this.expectText(this.lblTitle, 'Checkout: Complete!')
}

CheckoutCompletePage.prototype.validatePageUrl = function () {
    this.expectUrl('https://www.saucedemo.com/checkout-complete.html')
}

CheckoutCompletePage.prototype.validateHeaderMessage = function () {
    this.expectText(this.msgHeader, 'Thank you for your order!')
}

CheckoutCompletePage.prototype.validateOrderMessage = function () {
    this.expectText(this.msgOrder, 'Your order has been dispatched, and will arrive just as fast as the pony can get there!')
}

CheckoutCompletePage.prototype.clickBtnBackToHome = function () {
    this.click(this.btnBackHome)
}
