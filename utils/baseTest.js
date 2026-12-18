load('config.js')

// Abre e fecha o navegador de cada teste (equivalente ao utils/baseTest.js do Puppeteer).
// O driver é criado diretamente via Selenium (embutido no Galen) para permitir os mesmos
// argumentos do Chrome do projeto original e o modo headless pela variável HEADLESS.
function BaseTest() {
    this.driver = null
}

BaseTest.prototype.setup = function () {
    java.lang.System.setProperty('webdriver.chrome.driver', config.chromeDriverPath)
    var options = new org.openqa.selenium.chrome.ChromeOptions()
    var args = [
        '--start-maximized',
        '--disable-features=PasswordLeakDetection,PasswordManagerOnboarding',
        '--password-store=basic'
    ]
    if (config.headless) {
        args.push('--headless=new')
    }
    options.addArguments(args)
    this.driver = new org.openqa.selenium.chrome.ChromeDriver(options)
    // tempo máximo para scripts assíncronos executados na página (fetch do teste de performance)
    this.driver.manage().timeouts().setScriptTimeout(config.testTimeout, java.util.concurrent.TimeUnit.MILLISECONDS)
    // "page" mantém o mesmo nome usado nos testes do Puppeteer (baseTest.page)
    this.page = this.driver
}

BaseTest.prototype.teardown = function () {
    if (this.driver !== null) {
        this.driver.quit()
    }
}

// Organiza os testes como o describe/beforeEach/afterEach/test do Jest sobre o runner
// nativo do Galen: cada describe vira um grupo do Galen (aparece no relatório HTML) e
// cada test registra um teste nativo do Galen com o mesmo nome. Os hooks rodam dentro
// do próprio teste, na mesma sequência do Jest (beforeEach -> teste -> afterEach,
// e o afterEach roda mesmo quando o teste falha).
function describe(suiteName, body) {
    var beforeEachHooks = []
    var afterEachHooks = []

    function beforeEach(fn) {
        beforeEachHooks.push(fn)
    }

    function afterEach(fn) {
        afterEachHooks.push(fn)
    }

    function jestLikeTest(testName, fn, timeout) {
        var testTimeout = timeout || config.testTimeout
        test(testName, function () {
            var error = null
            var i
            try {
                for (i = 0; i < beforeEachHooks.length; i++) {
                    beforeEachHooks[i]()
                }
                var start = Date.now()
                fn()
                var elapsed = Date.now() - start
                // O Rhino executa de forma síncrona e não permite interromper o teste no meio;
                // o timeout é verificado ao final do corpo do teste (mesmo resultado: falha).
                if (elapsed > testTimeout) {
                    throw new Error('Exceeded timeout of ' + testTimeout + ' ms for a test. (took ' + elapsed + ' ms)')
                }
            } catch (e) {
                error = e
            }
            for (i = 0; i < afterEachHooks.length; i++) {
                try {
                    afterEachHooks[i]()
                } catch (e2) {
                    if (error === null) {
                        error = e2
                    }
                }
            }
            if (error !== null) {
                throw error
            }
        })
    }

    grouped([suiteName], function () {
        body(beforeEach, afterEach, jestLikeTest)
    })
}
