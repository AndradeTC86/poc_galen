load('../utils/config.js')
load('../utils/expect.js')

var By = org.openqa.selenium.By
var ExpectedConditions = org.openqa.selenium.support.ui.ExpectedConditions

// Tempo máximo de espera por elementos, textos e URLs (ms)
var DEFAULT_TIMEOUT = config.defaultTimeout
// Intervalo de verificação das esperas (ms)
var POLLING_INTERVAL = 100

function BasePage(page) {
    // "page" é o WebDriver do Selenium (mesmo nome do projeto Puppeteer)
    this.page = page
}

// Espera genérica (polling) até a condição retornar true ou estourar o timeout
BasePage.prototype.waitFor = function (condition, timeout) {
    var limit = Date.now() + (timeout || DEFAULT_TIMEOUT)
    while (true) {
        try {
            if (condition()) {
                return
            }
        } catch (e) {
            // condição ainda não pode ser avaliada; tenta novamente
        }
        if (Date.now() >= limit) {
            throw new Error('Timeout of ' + (timeout || DEFAULT_TIMEOUT) + ' ms exceeded')
        }
        java.lang.Thread.sleep(POLLING_INTERVAL)
    }
}

BasePage.prototype.navigate = function (path) {
    if (path === undefined) {
        path = '/'
    }
    this.page.get(config.baseURL + path)
}

BasePage.prototype.getCurrentUrl = function () {
    return String(this.page.getCurrentUrl())
}

// Equivalente ao page.waitForSelector(selector, { visible: true, timeout: 10000 }) do Puppeteer.
// Com { hidden: true } espera o elemento não existir ou ficar invisível.
BasePage.prototype.waitForSelector = function (selector, options) {
    options = options || {}
    var wait = new org.openqa.selenium.support.ui.WebDriverWait(this.page, Math.round((options.timeout || DEFAULT_TIMEOUT) / 1000))
    wait.pollingEvery(java.time.Duration.ofMillis(POLLING_INTERVAL))
    if (options.hidden) {
        wait.until(ExpectedConditions.invisibilityOfElementLocated(By.cssSelector(selector)))
        return null
    }
    return wait.until(ExpectedConditions.visibilityOfElementLocated(By.cssSelector(selector)))
}

BasePage.prototype.click = function (selector) {
    this.waitForSelector(selector)
    this.page.findElement(By.cssSelector(selector)).click()
}

BasePage.prototype.type = function (selector, text) {
    this.waitForSelector(selector)
    this.page.findElement(By.cssSelector(selector)).sendKeys(String(text))
}

BasePage.prototype.getText = function (selector) {
    this.waitForSelector(selector)
    return String(this.page.executeScript('return document.querySelector(arguments[0]).textContent', selector))
}

BasePage.prototype.getValue = function (selector) {
    this.waitForSelector(selector)
    return String(this.page.executeScript('return document.querySelector(arguments[0]).value', selector))
}

// Aguarda o texto do elemento ficar igual ao esperado (útil quando o mesmo
// seletor existe em várias páginas, como o título) e então faz a asserção.
BasePage.prototype.expectText = function (selector, expected) {
    var page = this.page
    try {
        this.waitFor(function () {
            return String(page.executeScript(
                'var el = document.querySelector(arguments[0]); return el !== null && el.textContent === arguments[1]',
                selector, expected)) === 'true'
        })
    } catch (e) {
        // segue para a asserção, que mostra o valor recebido
    }
    expect(this.getText(selector)).toBe(expected)
}

BasePage.prototype.expectUrl = function (expected) {
    var page = this.page
    try {
        this.waitFor(function () {
            return String(page.executeScript('return window.location.href === arguments[0]', expected)) === 'true'
        })
    } catch (e) {
        // segue para a asserção, que mostra o valor recebido
    }
    expect(this.getCurrentUrl()).toBe(expected)
}

BasePage.prototype.expectVisible = function (selector) {
    var visible = true
    try {
        this.waitForSelector(selector)
    } catch (e) {
        visible = false
    }
    expect(visible).toBeTruthy()
}

BasePage.prototype.expectNotVisible = function (selector) {
    var hidden = true
    try {
        this.waitForSelector(selector, { visible: false, hidden: true })
    } catch (e) {
        hidden = false
    }
    expect(hidden).toBeTruthy()
}

// Herança no estilo ES5 (o Rhino não suporta "class ... extends")
function extendBasePage(Child) {
    Child.prototype = Object.create(BasePage.prototype)
    Child.prototype.constructor = Child
    return Child
}
