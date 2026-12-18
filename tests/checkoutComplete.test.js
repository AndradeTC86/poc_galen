load('../utils/baseTest.js')
load('../page_objects/products.page.js')
load('../page_objects/checkoutComplete.page.js')
load('../commands/commands.js')

describe('Testar feature Checkout Complete', function (beforeEach, afterEach, test) {
    var baseTest
    var checkoutCompletePage

    beforeEach(function () {
        baseTest = new BaseTest()
        baseTest.setup()
        checkoutCompletePage = new CheckoutCompletePage(baseTest.page)
        setCheckoutComplete(baseTest.page)
        checkoutCompletePage.validatePageTitle()
        checkoutCompletePage.validatePageUrl()
    })

    afterEach(function () {
        baseTest.teardown()
    })

    //Estudar o motivo desse teste apresentar erro na execução
    test('Clicar no botão voltar para home deve voltar a página de produtos', function () {
        checkoutCompletePage.clickBtnBackToHome()
        var productsPage = new ProductsPage(baseTest.page)
        productsPage.validatePageTitle()
        productsPage.validatePageUrl()
    })
})
