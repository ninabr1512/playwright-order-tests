import { expect, type Locator, type Page } from '@playwright/test'
import { Button } from '../atoms/Button'
import { Link } from '../atoms/Link'

export abstract class BasePage {
  readonly header: Locator
  readonly logoLink: Link
  readonly statusButton: Button
  readonly logoutButton: Button
  readonly footer: Locator
  readonly langRuBtn: Button
  readonly langEnBtn: Button
  readonly politicsLink: Link
  readonly cookieLink: Link
  readonly conditionsLink: Link

  protected constructor(page: Page) {
    this.header = page.locator('.header')
    this.logoLink = new Link(this.header, 'mainPage-link')
    this.statusButton = new Button(this.header, 'openStatusPopup-button')
    this.logoutButton = new Button(this.header, 'logout-button')
    this.footer = page.locator('.Footer')
    this.langRuBtn = new Button(this.footer, 'language-ru')
    this.langEnBtn = new Button(this.footer, 'language-en')
    this.politicsLink = new Link(this.footer, 'privacy-policy')
    this.cookieLink = new Link(this.footer, 'cookie-policy')
    this.conditionsLink = new Link(this.footer, 'terms-of-service')
  }

  async checkHeader(): Promise<void> {
    await expect(this.header).toBeVisible()
  }

  async checkFooter(): Promise<void> {
    await this.politicsLink.checkVisible()
  }
}
