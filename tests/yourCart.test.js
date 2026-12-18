load('../utils/baseTest.js')
load('../page_objects/products.page.js')
load('../page_objects/yourCart.page.js')
load('../page_objects/checkoutYourInfo.page.js')
load('../commands/commands.js')

describe('Testar feature Your Cart', function (beforeEach, afterEach, test) {
    var baseTest
    var yourCartPage

    beforeEach(function () {
        baseTest = new BaseTest()
        baseTest.setup()
        yourCartPage = new YourCartPage(baseTest.page)
        setCart(baseTest.page)
        yourCartPage.validatePageTitle()
        yourCartPage.validatePageUrl()
    })

    afterEach(function () {
        baseTest.teardown()
    })

    //Estudar o motivo desse teste apresentar erro na execução
    test('Validar botão continuar comprando', function () {
        yourCartPage.clickBtnContinueShopping()
        var productsPage = new ProductsPage(baseTest.page)
        productsPage.validatePageTitle()

    })

    //Estudar o motivo desse teste apresentar erro na execução
    test('Validar botão remover produto', function () {
        yourCartPage.clickBtnRemoveFromCart()
        yourCartPage.validateProductNameNotVisible()
    })

    //Estudar o motivo desse teste apresentar erro na execução
    test('Validar botão checkout', function () {
        yourCartPage.clickBtnCheckout()
        var checkoutYourInfo = new CheckoutYourInfoPage(baseTest.page)
        checkoutYourInfo.validatePageTitle()
    })
})
