load('../utils/baseTest.js')
load('../page_objects/login.page.js')
load('../page_objects/products.page.js')

describe('Testar feature login', function (beforeEach, afterEach, test) {
    var login = fixture('login')
    var baseTest
    var loginPage
    var productsPage

    beforeEach(function () {
        baseTest = new BaseTest()
        baseTest.setup()
        loginPage = new LoginPage(baseTest.page)
        productsPage = new ProductsPage(baseTest.page)
        loginPage.navigate('/')
    })

    afterEach(function () {
        baseTest.teardown()
    })

    test('Realizar login com usuário standard', function () {
        loginPage.login(login.standard, login.password)
        productsPage.validatePageTitle()
        productsPage.validatePageUrl()
    })

    test('Realizar login com usuário bloqueado', function () {
        loginPage.login(login.locked, login.password)
        loginPage.validateLockedUserMessage()
    })

    test('Realizar login com usuário com problema', function () {
        loginPage.login(login.problem, login.password)
        productsPage.validateWrongImage()
    })

    test('Realizar login com usuário com erros de performance', function () {
        loginPage.login(login.performance, login.password)
        productsPage.validateResponseTime()
    }, 10000)

    test('Realizar login com usuário com erro de layout', function () {
        loginPage.login(login.visual, login.password)
        productsPage.validateLargeImage()
    })
})
