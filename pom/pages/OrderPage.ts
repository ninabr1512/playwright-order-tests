import { expect, type Locator, type Page } from '@playwright/test'
import { Button } from '../atoms/Button'
import { Input } from '../atoms/Input'
import { BasePage } from './BasePage'

export class OrderPage extends BasePage {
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
  readonly searchOrderInput: Input
  readonly searchButton: Button

  constructor(page: Page) {
    super(page)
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
    this.searchOrderInput = new Input(page, 'searchOrder-input')
    this.searchButton = new Button(page, 'searchOrder-submitButton')
  }

  async getTrackingCode(): Promise<string> {
    await expect(this.orderSuccessPopup).toContainText(/Tracking code:\s*\d+/)
    const popupText = await this.orderSuccessPopup.innerText()
    const match = popupText.match(/Tracking code:\s*(\d+)/)
    if (!match) {
      throw new Error(`Tracking code not found in popup text: ${popupText}`)
    }
    return match[1]
  }
}
