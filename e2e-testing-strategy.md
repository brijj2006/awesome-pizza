# E2E Testing Strategy for Awesome Pizza

## Overview

This site is a simple pizza ordering application with a menu, cart, order placement flow, and order lookup flow. The highest-value end-to-end tests should focus on the core user journeys rather than trying to cover every small UI interaction.

## Primary User Flows

### 1. Order Placement Flow
Verify that a customer can:
- open the homepage
- see the daily menu
- add pizzas to the cart
- enter their name
- place the order
- receive a success message
- see the created order details

### 2. Cart Validation Flow
Verify that the app correctly handles empty or incomplete orders:
- the Place Order button stays disabled until the cart has items and a name is entered
- adding and removing items updates the cart count correctly
- an error is shown when the user tries to place an order without required data

### 3. Order Lookup Flow
Verify that a customer can:
- enter an order ID
- retrieve the order details
- see an error message for invalid or missing order IDs

### 4. UI Smoke Checks
Verify that the page renders key sections:
- menu section
- cart section
- order management section
- theme toggle works as expected

## Recommended Test Coverage

### High Priority
1. Happy path: place an order successfully
2. Disable place-order button until required inputs are provided
3. Remove an item from the cart and update totals
4. Look up a valid order
5. Show an error for an invalid order lookup

### Medium Priority
1. Theme toggle behavior
2. Menu loads correctly from the API
3. Empty cart messaging
4. Basic page layout and section visibility

## Test Structure

A simple Playwright structure could look like:
- tests/e2e/order-flow.spec.ts
- tests/e2e/cart-validation.spec.ts
- tests/e2e/order-lookup.spec.ts
- tests/e2e/smoke.spec.ts

## Implementation Notes

Because this app uses in-memory data, tests should be isolated and deterministic:
- reset app state between tests where possible
- use unique customer names for order placement tests
- avoid brittle selectors where possible; prefer visible text and role-based queries

## Suggested First Tests

- customer can place an order from the menu
- order button stays disabled until both name and items are provided
- customer can remove an item from the cart
- lookup returns the correct order details
- lookup shows an error for a missing order
