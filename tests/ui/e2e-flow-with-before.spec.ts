import { expect, test } from '@playwright/test'
import { faker } from '@faker-js/faker/locale/en'
import { LoginPage } from '../../pom/pages/LoginPage'
import { OrderPage } from '../../pom/pages/OrderPage'
import { PASSWORD, USERNAME } from '../../config/env-data'

let loginPage: LoginPage
let orderPage: OrderPage

test.beforeEach(async ({ page }) => {
  loginPage = new LoginPage(page)
  orderPage = new OrderPage(page)
  await loginPage.open()
})

test('signIn button disabled when incorrect data inserted', async () => {
  await loginPage.usernameField.fill(faker.lorem.word(2))
  await loginPage.passwordField.fill(faker.lorem.word(7))
  await loginPage.signInButton.checkEnabled(false)
})

test('TL-17-3 login and verify order creation page elements', async () => {
  await loginPage.signIn(USERNAME, PASSWORD)
  await orderPage.statusButton.checkVisible()
  await orderPage.logoutButton.checkVisible()
  await orderPage.usernameField.checkVisible()
  await orderPage.phoneField.checkVisible()
  await orderPage.commentField.checkVisible()
  await orderPage.createOrderButton.checkVisible()
})

test('TL-17-4 login and create order', async () => {
  await loginPage.signIn(USERNAME, PASSWORD)
  await orderPage.usernameField.fill(faker.string.alpha(8))
  await orderPage.phoneField.fill(faker.string.numeric(8))
  await orderPage.commentField.fill(faker.string.alpha(10))
  await orderPage.createOrderButton.click()
  await expect(orderPage.orderSuccessPopup).toContainText('Order has been created!')
  await expect(orderPage.orderSuccessPopup).toContainText(/Tracking code: \d+/)
  await orderPage.orderSuccessOkButton.click()
})

test('TL-17-5 login and check validation errors for name and phone', async () => {
  await loginPage.signIn(USERNAME, PASSWORD)
  await orderPage.usernameField.fill('a')
  await orderPage.phoneField.fill('123')
  await expect(orderPage.usernameError).toHaveText(
    'The field must contain at least of characters: 2',
  )
  await expect(orderPage.phoneError).toHaveText('The field must contain at least of characters: 6')
  await orderPage.createOrderButton.checkEnabled(false)
})

test('TL-17-6 login and logout', async () => {
  await loginPage.signIn(USERNAME, PASSWORD)
  await orderPage.logoutButton.click()
  await loginPage.signInButton.checkVisible()
})
