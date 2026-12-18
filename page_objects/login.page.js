load('base.page.js')

function LoginPage(page) {
    BasePage.call(this, page)
    this.txtUserName = '#user-name'
    this.txtPassword = '#password'
    this.btnLogin = '#login-button'
    this.msgLockedUser = '[data-test="error"]'
}
extendBasePage(LoginPage)

LoginPage.prototype.login = function (username, password) {
    this.type(this.txtUserName, username)
    this.type(this.txtPassword, password)
    this.click(this.btnLogin)
}

LoginPage.prototype.validateLockedUserMessage = function () {
    this.expectText(this.msgLockedUser, 'Epic sadface: Sorry, this user has been locked out.')
}
