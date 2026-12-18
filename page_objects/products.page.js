load('base.page.js')

function ProductsPage(page) {
    BasePage.call(this, page)
    this.produto = fixture('produtos')
    this.lblTitle = '[data-test="title"]'
    this.imgProduct = '[data-test="inventory-item-sauce-labs-backpack-img"]'
    this.btnCart = '[data-test="shopping-cart-link"]'
    this.bdgShoppingCart = '.shopping_cart_badge'
    this.lnkBackToProducts = '[data-test="back-to-products"]'
    this.menuOrdenar = '[data-test="product-sort-container"]'
    this.btnAddToCart = '[data-test="add-to-cart"]'
    this.btnRemoveFromCart = '[data-test="remove"]'
    this.lblItemName = '.inventory_item_name'
    this.lblItemPrice = '.inventory_item_price'
}
extendBasePage(ProductsPage)

ProductsPage.prototype.validatePageTitle = function () {
    this.expectText(this.lblTitle, 'Products')
}

ProductsPage.prototype.validatePageUrl = function () {
    this.expectUrl('https://www.saucedemo.com/inventory.html')
}

ProductsPage.prototype.getBtnAddToCart = function (produto) {
    return '[data-test="add-to-cart-' + produto + '"]'
}

ProductsPage.prototype.getBtnRemoveFromCart = function (produto) {
    return '[data-test="remove-' + produto + '"]'
}

ProductsPage.prototype.clickBtnAddToCart = function () {
    this.click(this.getBtnAddToCart(this.produto[0].produto))
}

ProductsPage.prototype.clickBtnRemoveFromCart = function () {
    this.click(this.getBtnRemoveFromCart(this.produto[0].produto))
}

ProductsPage.prototype.clickBtnAddToCartFromProductPage = function () {
    this.click(this.btnAddToCart)
}

ProductsPage.prototype.clickBtnRemoveFromCartFromProductPage = function () {
    this.click(this.btnRemoveFromCart)
}

ProductsPage.prototype.clickBtnAddToCartAllProducts = function () {
    for (var i = 0; i < this.produto.length; i++) {
        this.click(this.getBtnAddToCart(this.produto[i].produto))
    }
}

ProductsPage.prototype.clickBtnRemoveFromCartAllProducts = function () {
    for (var i = 0; i < this.produto.length; i++) {
        this.click(this.getBtnRemoveFromCart(this.produto[i].produto))
    }
}

ProductsPage.prototype.clickBtnGoToCart = function () {
    this.click(this.btnCart)
}

ProductsPage.prototype.clickLinkBackToProducts = function () {
    this.click(this.lnkBackToProducts)
}

ProductsPage.prototype.clickImgProduct = function () {
    this.click(this.imgProduct)
}

// Equivalente ao page.select(selector, value) do Puppeteer
ProductsPage.prototype.selectOption = function (value) {
    var select = new org.openqa.selenium.support.ui.Select(this.page.findElement(By.cssSelector(this.menuOrdenar)))
    select.selectByValue(value)
}

ProductsPage.prototype.orderByNameZtoA = function () {
    this.waitForSelector(this.menuOrdenar)
    this.selectOption('za')
}

ProductsPage.prototype.orderByPriceLowToHigh = function () {
    this.waitForSelector(this.menuOrdenar)
    this.selectOption('lohi')
}

ProductsPage.prototype.orderByPriceHighToLow = function () {
    this.waitForSelector(this.menuOrdenar)
    this.selectOption('hilo')
}

ProductsPage.prototype.validateBdgShoppingCartNumber = function (number) {
    this.expectText(this.bdgShoppingCart, String(number))
}

ProductsPage.prototype.validateBdgShoppingCartNotVisible = function () {
    this.expectNotVisible(this.bdgShoppingCart)
}

ProductsPage.prototype.validateBtnAddToCartFromProductPageVisible = function () {
    this.expectVisible(this.btnAddToCart)
}

ProductsPage.prototype.validateBtnRemoveFromCartFromProductPageVisible = function () {
    this.expectVisible(this.btnRemoveFromCart)
}

ProductsPage.prototype.validateBtnAddToCartVisible = function () {
    this.expectVisible(this.getBtnAddToCart(this.produto[0].produto))
}

ProductsPage.prototype.validateBtnRemoveFromCartVisible = function () {
    this.expectVisible(this.getBtnRemoveFromCart(this.produto[0].produto))
}

ProductsPage.prototype.validateResponseTime = function () {
    var startTime = Date.now()
    // fetch executado dentro da página (contexto do navegador), como o page.evaluate do Puppeteer
    var rawResult = this.page.executeAsyncScript(
        'var done = arguments[arguments.length - 1];' +
        'fetch(' +
        '    "https://events.backtrace.io/api/unique-events/submit?universe=UNIVERSE&token=TOKEN",' +
        '    {' +
        '        method: "POST",' +
        '    }' +
        ')' +
        '.then(function (response) { done(JSON.stringify({ status: response.status })) })' +
        '.catch(function (error) { done(JSON.stringify({ error: String(error) })) })'
    )
    var endTime = Date.now()
    var result = JSON.parse(String(rawResult))
    // se o fetch falhar, o page.evaluate do Puppeteer rejeita e o teste falha
    if (result.error !== undefined) {
        throw new Error(result.error)
    }
    var response = result.status
    var responseDuration = endTime - startTime
    expect(responseDuration).toBeGreaterThan(400)
}

ProductsPage.prototype.validateWrongImage = function () {
    this.waitForSelector(this.imgProduct)
    var imgSrc = String(this.page.executeScript('return document.querySelector(arguments[0]).getAttribute("src")', this.imgProduct))
    // o nome do arquivo tem hash de build, que muda a cada deploy do site
    expect(imgSrc).toContain('sl-404')
}

ProductsPage.prototype.validateLargeImage = function () {
    var imgElement = this.waitForSelector(this.imgProduct)
    // equivalente ao elementHandle.boundingBox() do Puppeteer (valores fracionários)
    var boundingBox = JSON.parse(String(this.page.executeScript(
        'var r = arguments[0].getBoundingClientRect(); return JSON.stringify({ width: r.width, height: r.height })',
        imgElement)))
    var width = Math.round(boundingBox.width)
    var height = Math.round(boundingBox.height)
    expect(width).toBe(262)
    expect(height).toBe(238)
}

// Lê a lista de textos/preços da página (equivalente ao page.$$eval do Puppeteer)
ProductsPage.prototype.getItemNames = function () {
    return JSON.parse(String(this.page.executeScript(
        'return JSON.stringify(Array.prototype.map.call(document.querySelectorAll(arguments[0]), function (el) { return el.textContent }))',
        this.lblItemName)))
}

ProductsPage.prototype.getItemPrices = function () {
    return JSON.parse(String(this.page.executeScript(
        'return JSON.stringify(Array.prototype.map.call(document.querySelectorAll(arguments[0]), function (el) { return parseFloat(el.textContent.replace("$", "")) }))',
        this.lblItemPrice)))
}

ProductsPage.prototype.validateSortedProductsAtoZ = function () {
    this.waitForSelector(this.lblItemName)
    var items = this.getItemNames()
    var sortedItems = items.slice().sort()
    expect(items).toEqual(sortedItems)
}

ProductsPage.prototype.validateSortedProductsZtoA = function () {
    this.waitForSelector(this.lblItemName)
    var items = this.getItemNames()
    var sortedItems = items.slice().sort().reverse()
    expect(items).toEqual(sortedItems)
}

ProductsPage.prototype.validateSortedProductsLowToHigh = function () {
    this.waitForSelector(this.lblItemPrice)
    var items = this.getItemPrices()
    var sortedPrices = items.slice().sort(function (a, b) { return a - b })
    expect(items).toEqual(sortedPrices)
}

ProductsPage.prototype.validateSortedProductsHighToLow = function () {
    this.waitForSelector(this.lblItemPrice)
    var items = this.getItemPrices()
    var sortedPrices = items.slice().sort(function (a, b) { return b - a })
    expect(items).toEqual(sortedPrices)
}
