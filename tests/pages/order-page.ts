import type { Locator, Page } from '@playwright/test'
import { Button } from '../../pom/atoms/Button'
import { Input } from '../../pom/atoms/Input'

export class OrderPage {
  readonly page: Page
  readonly statusButton: Button
  readonly logoutButton: Button
  readonly usernameField: Input
  readonly phoneField: Input
  readonly commentField: Input
  readonly createOrderButton: Button
  readonly usernameError: Locator
  readonly phoneError: Locator
  readonly orderSuccessPopup: Locator
  readonly orderSuccessOkButton: Button

  constructor(page: Page) {
    this.page = page
    this.statusButton = new Button(page, 'openStatusPopup-button')
    this.logoutButton = new Button(page, 'logout-button')
    this.usernameField = new Input(page, 'username-input')
    this.phoneField = new Input(page, 'phone-input')
    this.commentField = new Input(page, 'comment-input')
    this.createOrderButton = new Button(page, 'createOrder-button')
    this.usernameError = page.getByTestId('username-input-error')
    this.phoneError = page.getByTestId('phone-input-error')
    this.orderSuccessPopup = page.getByTestId('orderSuccessfullyCreated-popup')
    this.orderSuccessOkButton = new Button(page, 'orderSuccessfullyCreated-popup-ok-button')
  }
}
