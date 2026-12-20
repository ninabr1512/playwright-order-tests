import { faker } from '@faker-js/faker/locale/en'
import { test } from '@playwright/test'
import { PASSWORD, USERNAME } from '../../config/env-data'
import { FoundPage } from '../../pom/pages/FoundPage'
import { LoginPage } from '../../pom/pages/LoginPage'
import { NotFoundPage } from '../../pom/pages/NotFoundPage'
import { OrderPage } from '../../pom/pages/OrderPage'

test.describe('TL-18 e2e', () => {
  let loginPage: LoginPage
  let orderPage: OrderPage
  let notFoundPage: NotFoundPage
  let foundPage: FoundPage

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page)
    orderPage = new OrderPage(page)
    notFoundPage = new NotFoundPage(page)
    foundPage = new FoundPage(page)
    await loginPage.open()
  })

  test('TL-18-1 Not Found Page test', async () => {
    await loginPage.signIn(USERNAME, PASSWORD)
    await orderPage.statusButton.checkVisible()
    await orderPage.statusButton.click()
    await orderPage.searchOrderInput.fill('0')
    await orderPage.searchButton.click()
    await notFoundPage.checkNotFoundPageVisible()
  })

  test('TL-18-2 Found Page test', async () => {
    await loginPage.signIn(USERNAME, PASSWORD)
    await orderPage.usernameField.fill(faker.string.alpha(8))
    await orderPage.phoneField.fill(faker.string.numeric(8))
    await orderPage.commentField.fill(faker.string.alpha(10))
    await orderPage.createOrderButton.click()
    const trackingCode = await orderPage.getTrackingCode()
    await orderPage.orderSuccessOkButton.click()
    await orderPage.statusButton.click()
    await orderPage.searchOrderInput.fill(trackingCode)
    await orderPage.searchButton.click()
    await foundPage.checkFoundPageVisible()
  })
  test('TL-18-3 Header and footer are visible on the order page', async () => {
    await loginPage.signIn(USERNAME, PASSWORD)
    await orderPage.checkHeader()
    await orderPage.statusButton.checkVisible()
    await orderPage.logoutButton.checkVisible()
    await orderPage.checkFooter()
  })
})
