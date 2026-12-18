load('../utils/baseTest.js')
load('../page_objects/checkoutOverview.page.js')
load('../page_objects/products.page.js')
load('../page_objects/checkoutComplete.page.js')
load('../commands/commands.js')

describe('Testar feature Checkout Overview', function (beforeEach, afterEach, test) {
    var baseTest
    var checkoutOverviewPage

    beforeEach(function () {
        baseTest = new BaseTest()
        baseTest.setup()
        checkoutOverviewPage = new CheckoutOverviewPage(baseTest.page)
        setCheckoutOverview(baseTest.page)
        checkoutOverviewPage.validatePageTitle()
        checkoutOverviewPage.validatePageUrl()
    })

    afterEach(function () {
        baseTest.teardown()
    })

    //Estudar o motivo desse teste apresentar erro na execução
    test('Botão cancelar deve voltar para a página de produtos', function () {
        checkoutOverviewPage.clickBtnCancel()
        var productsPage = new ProductsPage(baseTest.page)
        productsPage.validatePageTitle()
        productsPage.validatePageUrl()
    })

    //Estudar o motivo desse teste apresentar erro na execução
    test('Botão continuar deve finalizar o pedido', function () {
        checkoutOverviewPage.clickBtnContinue()
        var checkoutCompletePage = new CheckoutCompletePage(baseTest.page)
        checkoutCompletePage.validatePageTitle()
        checkoutCompletePage.validatePageUrl()
        checkoutCompletePage.validateHeaderMessage()
        checkoutCompletePage.validateOrderMessage()
    })
})
