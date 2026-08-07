import { expect, type Locator, type Page } from '@playwright/test';

export class AwesomePizzaPage {
  readonly page: Page;
  readonly appHeading: Locator;
  readonly menuHeading: Locator;
  readonly orderHeading: Locator;
  readonly orderManagementHeading: Locator;
  readonly themeToggle: Locator;
  readonly customerNameInput: Locator;
  readonly placeOrderButton: Locator;
  readonly cartTotal: Locator;
  readonly notification: Locator;
  readonly orderDetails: Locator;
  readonly orderIdInput: Locator;
  readonly lookupOrderButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.appHeading = page.getByRole('heading', { name: /Awesome Pizza/i });
    this.menuHeading = page.getByRole('heading', { name: "Today's Menu" });
    this.orderHeading = page.getByRole('heading', { name: 'Your Order' });
    this.orderManagementHeading = page.getByRole('heading', { name: 'Order Management' });
    this.themeToggle = page.getByRole('button', { name: 'Toggle dark theme' });
    this.customerNameInput = page.getByLabel('Your Name:');
    this.placeOrderButton = page.getByRole('button', { name: 'Place Order' });
    this.cartTotal = page.locator('#total-items');
    this.notification = page.locator('#notification');
    this.orderDetails = page.locator('#order-details');
    this.orderIdInput = page.getByLabel('Order ID:');
    this.lookupOrderButton = page.getByRole('button', { name: 'Look Up Order' });
  }

  async goto() {
    await this.page.goto('/');
  }

  async addPizzaToCart(pizzaName: string, quantity = 1) {
    const menuItem = this.page.locator('.menu-item').filter({ hasText: pizzaName });
    await expect(menuItem).toBeVisible();

    for (let index = 0; index < quantity; index += 1) {
      await menuItem.locator('.quantity-btn').last().click();
    }
  }

  async fillCustomerName(name: string) {
    await this.customerNameInput.fill(name);
  }

  async placeOrder() {
    await this.placeOrderButton.click();
  }

  async lookupOrder(orderId: string) {
    await this.orderIdInput.fill(orderId);
    await this.lookupOrderButton.click();
  }

  async toggleTheme() {
    await this.themeToggle.click();
  }
}
