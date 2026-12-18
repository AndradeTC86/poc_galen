load('../page_objects/login.page.js')
load('../page_objects/products.page.js')
load('../page_objects/yourCart.page.js')
load('../page_objects/checkoutYourInfo.page.js')
load('../page_objects/checkoutOverview.page.js')

function autoLogin(page) {
    var login = fixture('login')
    var loginPage = new LoginPage(page)
    loginPage.navigate('/')
    loginPage.login(login.standard, login.password)
}

function setCart(page) {
    autoLogin(page)
    var productsPage = new ProductsPage(page)
    productsPage.clickBtnAddToCart()
    productsPage.clickBtnGoToCart()
}

function setCheckout(page) {
    setCart(page)
    var yourCartPage = new YourCartPage(page)
    yourCartPage.clickBtnCheckout()
}

function setCheckoutOverview(page) {
    var cliente = fixture('clientes')
    setCheckout(page)
    var checkoutYourInfoPage = new CheckoutYourInfoPage(page)
    checkoutYourInfoPage.fillTextFields(cliente.firstName, cliente.lastName, cliente.zipCode)
    checkoutYourInfoPage.clickBtnContinue()
}

function setCheckoutComplete(page) {
    setCheckoutOverview(page)
    var checkoutOverviewPage = new CheckoutOverviewPage(page)
    checkoutOverviewPage.clickBtnContinue()
}
