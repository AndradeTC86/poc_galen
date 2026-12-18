# POC Galen

# Automação E2E Utilizando o framework Galen

Esse é um repositório de automação de testes, desenvolvido para trabalhar com o framework Galen.

## Table of Contents

1. [Objetivo](#objetivo)
2. [Estrutura do projeto](#estrutura-do-projeto)
3. [Setup inicial](#setup-inicial)
4. [Executando Automação](#executando-automação)
5. [Observações sobre a conversão](#observações-sobre-a-conversão)

## Objetivo

O objetivo desse projeto é criar uma automação do site https://www.saucedemo.com/, utilizando [Galen Framework](https://galenframework.com/) (versão 2.4.4, com o runner nativo `galen test`) como framework de testes em combinação com a linguagem de programação Javascript, com a finalidade de comparar com os frameworks de teste Playwright, Cypress e Selenium como complemento do que foi analisado no Trabalho de Conclusão de Curso da Especialização em Testes Ágeis da faculdade CESAR School.

## Estrutura do projeto

```
|--- commands          
|--- fixtures          
|--- page_objects      
|--- tests             
|--- tools             
|--- utils             
|--- reports           
|--- package.json
```

- Cada arquivo `tests/*.test.js` corresponde a uma suíte (`describe`) do projeto original. O nome do describe (ex.: `Testar feature login`) é registrado como **grupo** do Galen e aparece no relatório HTML; o nome de cada teste é idêntico ao original.
- `utils/baseTest.js` contém o `BaseTest` (abre/fecha o Chrome via Selenium embutido no Galen) e um pequeno `describe(nome, function (beforeEach, afterEach, test) {...})` que mantém a mesma organização do Jest sobre o runner nativo (`test()`/`grouped()` da API JavaScript do Galen).
- `utils/expect.js` implementa os matchers do Jest usados no projeto original (o Galen não possui biblioteca de asserções).

## Executando os testes

### Setup inicial

1. Esse projeto necessita do node.js (para o npm e o chromedriver) e do Java (para o Galen). Faça o download do node.js pelo site [Node](https://nodejs.org/en/download/) e do Java (11 ou superior).
2. Execute o comando `npm install` para instalar as dependências (o `chromedriver` compatível com o Google Chrome instalado — atualmente a major 159).
3. O Galen 2.4.4 já está em `tools/galen-2.4.4.jar` (distribuição `galen-bin-2.4.4.zip` das releases do GitHub do Galen).

### Executando Automação

- Execute um dos comandos abaixo para executar os testes.
  Exemplos:
- Para executar todos os testes em formato headed, execute `npm test` (ou `npm run test:galen`)
- Para executar todos os testes em formato headless, defina a variável de ambiente `HEADLESS=true`:
  - Git Bash: `HEADLESS=true npm test`
  - PowerShell: `$env:HEADLESS='true'; npm test`
- Para executar apenas uma suíte: `java -jar ./tools/galen-2.4.4.jar test tests/login.test.js --htmlreport reports`
- O relatório HTML é gerado em `reports/report.html`.

## Observações sobre a conversão

- O motor JavaScript do Galen é o Rhino (ES5, síncrono): não há `async/await`, `class`, `let/const` nem template strings. Os page objects usam funções construtoras com herança via prototype e `load()` no lugar de `require()`; as massas de dados são lidas com `readFile()` + `JSON.parse`.
- Esperas: `waitForSelector` usa `WebDriverWait` + `ExpectedConditions.visibilityOfElementLocated`/`invisibilityOfElementLocated` (10s, polling de 100ms); `expectText`/`expectUrl` fazem polling de até 10s do `textContent`/`window.location.href` e depois a asserção de igualdade exata, como no original.
- `validateResponseTime` executa o `fetch` POST dentro da página com `executeAsyncScript`; `validateLargeImage` usa o `getBoundingClientRect()` da imagem com `Math.round` (equivalente ao `boundingBox()` do Puppeteer). Não foi usada spec de layout `.gspec`, pois o Galen mede elementos em pixels inteiros truncados, o que não equivale ao arredondamento do teste original.
- Timeout de teste: o Rhino não permite interromper um teste em andamento; o timeout (60s padrão e 10s no teste de performance) é verificado ao final do corpo do teste, falhando-o se excedido.
- Os testes são executados em série (o runner do Galen só paraleliza com `--parallel-tests`).
