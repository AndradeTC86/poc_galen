load('../utils/baseTest.js')
load('../page_objects/yourCart.page.js')
load('../page_objects/checkoutYourInfo.page.js')
load('../page_objects/checkoutOverview.page.js')
load('../commands/commands.js')

describe('Testar feature Checkout Your Information', function (beforeEach, afterEach, test) {
    var cliente = fixture('clientes')
    var baseTest
    var checkoutYourInfoPage

    beforeEach(function () {
        baseTest = new BaseTest()
        baseTest.setup()
        checkoutYourInfoPage = new CheckoutYourInfoPage(baseTest.page)
        setCheckout(baseTest.page)
        checkoutYourInfoPage.validatePageTitle()
        checkoutYourInfoPage.validatePageUrl()
    })

    afterEach(function () {
        baseTest.teardown()
    })

    //Estudar o motivo desse teste apresentar erro na execução
    test('Clicar botão cancelar deve retornar ao carrinho e não salva as informações', function () {
        checkoutYourInfoPage.fillTextFields(cliente.firstName, cliente.lastName, cliente.zipCode)
        checkoutYourInfoPage.clickBtnCancel()
        var yourCartPage = new YourCartPage(baseTest.page)
        yourCartPage.validatePageTitle()
        yourCartPage.validatePageUrl()
        yourCartPage.clickBtnCheckout()
        checkoutYourInfoPage.validateTxtFirstNameEmpty()
        checkoutYourInfoPage.validateTxtLastNameEmpty()
        checkoutYourInfoPage.validateTxtZipCodeEmpty()
    })

    //Estudar o motivo desse teste apresentar erro na execução
    test('Validar preencher os campos de texto e clicar em continuar', function () {
        checkoutYourInfoPage.fillTextFields(cliente.firstName, cliente.lastName, cliente.zipCode)
        checkoutYourInfoPage.clickBtnContinue()
        var checkoutOverviewPage = new CheckoutOverviewPage(baseTest.page)
        checkoutOverviewPage.validatePageTitle()
        checkoutOverviewPage.validatePageUrl()
    })

    //Estudar o motivo desse teste apresentar erro na execução
    test('Validar obrigatoriedade dos campos de texto', function () {
        checkoutYourInfoPage.clickBtnContinue()
        checkoutYourInfoPage.validateFirstNameRequiredMessage()
        checkoutYourInfoPage.fillTxtFirstName(cliente.firstName)
        checkoutYourInfoPage.clickBtnContinue()
        checkoutYourInfoPage.validateLastNameRequiredMessage()
        checkoutYourInfoPage.fillTxtLastName(cliente.lastName)
        checkoutYourInfoPage.clickBtnContinue()
        checkoutYourInfoPage.validateZipCodeRequiredMessage()
    })
})
