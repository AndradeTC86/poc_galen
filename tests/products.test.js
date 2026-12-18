load('../commands/commands.js')
load('../utils/baseTest.js')
load('../page_objects/products.page.js')
load('../page_objects/yourCart.page.js')

describe('Testar feature lista de produtos', function (beforeEach, afterEach, test) {
    var baseTest
    var productsPage

    beforeEach(function () {
        baseTest = new BaseTest()
        baseTest.setup()
        productsPage = new ProductsPage(baseTest.page)
        autoLogin(baseTest.page)
        productsPage.validatePageTitle()
        productsPage.validatePageUrl()
    })

    afterEach(function () {
        baseTest.teardown()
    })

    //Estudar o motivo desse teste apresentar erro na execução
    test('Inserir produto no carrinho e validar que foi gravado corretamente no carrinho', function () {
        productsPage.clickBtnAddToCart()
        productsPage.validateBdgShoppingCartNumber('1')
        productsPage.clickBtnGoToCart()
        var yourCartPage = new YourCartPage(baseTest.page)
        yourCartPage.validateProductName()
    })

    //Esse teste está passando na maior parte das vezes, mas é importante entender o que faz ele retornar erro
    test('Remover produto do carrinho pela página de produtos', function () {
        productsPage.clickBtnAddToCart()
        productsPage.validateBdgShoppingCartNumber('1')
        productsPage.validateBtnRemoveFromCartVisible()
        productsPage.clickBtnRemoveFromCart()
        productsPage.validateBdgShoppingCartNotVisible()
        productsPage.validateBtnAddToCartVisible()
    })

    //Estudar o motivo desse teste apresentar erro na execução
    test('Adicionar produto no carrinho pela página do produto e verificar que gravou corretamente no carrinho', function () {
        productsPage.clickImgProduct()
        productsPage.clickBtnAddToCartFromProductPage()
        productsPage.validateBdgShoppingCartNumber('1')
        productsPage.clickBtnGoToCart()
        var yourCartPage = new YourCartPage(baseTest.page)
        yourCartPage.validateProductName()
    })

    //Estudar o motivo desse teste apresentar erro na execução
    test('Remover produto do carrinho pela página do produto e voltar a página de produtos', function () {
        productsPage.clickBtnAddToCart()
        productsPage.validateBdgShoppingCartNumber('1')
        productsPage.clickImgProduct()
        productsPage.validateBtnRemoveFromCartFromProductPageVisible()
        productsPage.clickBtnRemoveFromCartFromProductPage()
        productsPage.validateBdgShoppingCartNotVisible()
        productsPage.validateBtnAddToCartFromProductPageVisible()
        productsPage.clickLinkBackToProducts()
        productsPage.validatePageTitle()
    })

    //Estudar o motivo desse teste apresentar erro na execução
    test('Validar adicionar e remover todos os produtos no carrinho', function () {
        productsPage.clickBtnAddToCartAllProducts()
        productsPage.validateBdgShoppingCartNumber('6')
        productsPage.clickBtnRemoveFromCartAllProducts()
        productsPage.validateBdgShoppingCartNotVisible()
    })

    test('Validar ordenação padrão em ordem alfabética crescente', function () {
        productsPage.validateSortedProductsAtoZ()
    })

    test('Ordenar produtos em ordem alfabética decrescente', function () {
        productsPage.orderByNameZtoA()
        productsPage.validateSortedProductsZtoA()
    })

    test('Ordenar produtos em preço do menor para o maior', function () {
        productsPage.orderByPriceLowToHigh()
        productsPage.validateSortedProductsLowToHigh()
    })

    test('Ordenar produtos em preço do maior para o menor', function () {
        productsPage.orderByPriceHighToLow()
        productsPage.validateSortedProductsHighToLow()
    })

})
