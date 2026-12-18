load('base.page.js')

function YourCartPage(page) {
    BasePage.call(this, page)
    this.produto = fixture('produtos')
    this.lblTitle = '[data-test="title"]'
    this.lblItemName = '[data-test="inventory-item-name"]'
    this.btnContinueShopping = '[data-test="continue-shopping"]'
    this.btnCheckout = '[data-test="checkout"]'
}
extendBasePage(YourCartPage)

YourCartPage.prototype.validatePageTitle = function () {
    this.expectText(this.lblTitle, 'Your Cart')
}

YourCartPage.prototype.validatePageUrl = function () {
    this.expectUrl('https://www.saucedemo.com/cart.html')
}

YourCartPage.prototype.validateProductName = function () {
    this.expectText(this.lblItemName, this.produto[0].name)
}

YourCartPage.prototype.validateProductNameNotVisible = function () {
    this.expectNotVisible(this.lblItemName)
}

YourCartPage.prototype.clickBtnContinueShopping = function () {
    this.click(this.btnContinueShopping)
}

YourCartPage.prototype.clickBtnCheckout = function () {
    this.click(this.btnCheckout)
}

YourCartPage.prototype.getBtnRemoveFromCart = function (produto) {
    return '[data-test="remove-' + produto + '"]'
}

YourCartPage.prototype.clickBtnRemoveFromCart = function () {
    this.click(this.getBtnRemoveFromCart(this.produto[0].produto))
}
