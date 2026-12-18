// Configurações gerais da automação (equivalente ao utils/config.js do Puppeteer)
// Observação: o motor JavaScript do Galen é o Rhino (ES5) — sem let/const, async/await,
// classes ou template strings. Os caminhos de readFile() são relativos ao diretório
// de execução (raiz do projeto, onde o "npm test" é executado).
var config = {
    baseURL: 'http://www.saucedemo.com',
    // Tempo máximo de espera por elementos, textos e URLs (ms)
    defaultTimeout: 10000,
    // Timeout padrão de cada teste (ms), como o testTimeout do jest.config.js
    testTimeout: 60000,
    headless: String(java.lang.System.getenv('HEADLESS')) === 'true',
    chromeDriverPath: 'node_modules/chromedriver/lib/chromedriver/chromedriver' +
        (String(java.lang.System.getProperty('os.name')).toLowerCase().indexOf('win') === 0 ? '.exe' : '')
}

// Lê uma massa de dados da pasta fixtures (equivalente ao require('../fixtures/x.json'))
function fixture(name) {
    return JSON.parse(String(readFile('fixtures/' + name + '.json')))
}
