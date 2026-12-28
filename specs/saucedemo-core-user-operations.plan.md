# SauceDemo Core User Operations Test Plan

## Application Overview

A practical UI test plan for the SauceDemo e-commerce demo at https://www.saucedemo.com, covering the five main shopper operations: sign in, discover products, manage the shopping cart, complete checkout, and sign out. Scenarios use the displayed standard_user demo account and assume an isolated fresh browser state unless a step says otherwise. Avoid sharing the demo account with concurrent tests because cart state is session-dependent.

## Test Scenarios

### 1. 1. Account sign-in

**Seed:** `tests/seed.spec.ts`

#### 1.1. Validate required credentials and sign in as a standard shopper

**File:** `tests/saucedemo/sign-in.spec.ts`

**Steps:**
  1. Precondition: Start at the login page in a fresh browser session with no authenticated user.
    - expect: The Username and Password fields and Login button are visible.
  2. Click Login without entering either field.
    - expect: The login page remains open and displays the validation message “Epic sadface: Username is required”.
  3. Enter standard_user in Username and secret_sauce in Password, then click Login.
    - expect: The user is authenticated and the Products catalog opens at /inventory.html.
    - expect: The catalog displays six products and the cart is initially empty.

### 2. 2. Product discovery

**Seed:** `tests/seed.spec.ts`

#### 2.1. Browse products, sort by price, and view product details

**File:** `tests/saucedemo/product-discovery.spec.ts`

**Steps:**
  1. Precondition: Start in a fresh browser session, then sign in with standard_user / secret_sauce.
    - expect: The Products catalog is displayed with six product cards and a Sort products dropdown.
  2. Select Price (low to high) from Sort products.
    - expect: Products are ordered by ascending price, with Sauce Labs Onesie ($7.99) first and Sauce Labs Fleece Jacket ($49.99) last.
  3. Select Price (high to low).
    - expect: Products are ordered by descending price, with Sauce Labs Fleece Jacket ($49.99) first and Sauce Labs Onesie ($7.99) last.
  4. Select Name (A to Z), then open the Sauce Labs Backpack product details.
    - expect: The catalog is alphabetically ordered before navigation.
    - expect: The detail page shows Sauce Labs Backpack, its description, price $29.99, Add to cart, and Back to products.
  5. Click Back to products.
    - expect: The Products catalog is displayed again.

### 3. 3. Shopping cart management

**Seed:** `tests/seed.spec.ts`

#### 3.1. Add, review, remove, and continue shopping with cart items

**File:** `tests/saucedemo/cart-management.spec.ts`

**Steps:**
  1. Precondition: Start in a fresh browser session, then sign in with standard_user / secret_sauce.
    - expect: The Products catalog is displayed and the cart badge is empty.
  2. Add Sauce Labs Backpack and Sauce Labs Bike Light to the cart from their product cards.
    - expect: Both products show a Remove action after being added.
    - expect: The cart badge shows 2 items.
  3. Open the cart.
    - expect: Your Cart lists Sauce Labs Backpack and Sauce Labs Bike Light, each with quantity 1.
    - expect: Continue Shopping and Checkout actions are available.
  4. Remove Sauce Labs Backpack from the cart.
    - expect: Sauce Labs Backpack is no longer listed.
    - expect: Sauce Labs Bike Light remains with quantity 1 and the cart badge shows 1.
  5. Click Continue Shopping.
    - expect: The Products catalog is displayed and the remaining cart item is retained.

### 4. 4. Checkout and order completion

**Seed:** `tests/seed.spec.ts`

#### 4.1. Validate checkout information and place an order

**File:** `tests/saucedemo/checkout.spec.ts`

**Steps:**
  1. Precondition: Start in a fresh browser session, sign in with standard_user / secret_sauce, and add Sauce Labs Backpack ($29.99) to the cart.
    - expect: The cart badge shows 1 item.
  2. Open the cart and click Checkout.
    - expect: The Checkout: Your Information form displays First Name, Last Name, Zip/Postal Code, Cancel, and Continue.
  3. Click Continue with all checkout fields empty.
    - expect: Checkout remains on the information step and displays a validation alert requiring checkout information.
  4. Enter Taylor as First Name, Tester as Last Name, and 12345 as Zip/Postal Code, then click Continue.
    - expect: The Checkout: Overview page is displayed with the backpack in the order summary.
    - expect: Payment Information and Shipping Information are shown.
    - expect: The summary shows item total $29.99, tax $2.40, and total $32.39.
  5. Click Finish.
    - expect: The Checkout: Complete! page displays “Thank you for your order!” and a dispatch confirmation.
    - expect: The cart is empty.

### 5. 5. Sign out

**Seed:** `tests/seed.spec.ts`

#### 5.1. Sign out from an authenticated shopper session

**File:** `tests/saucedemo/sign-out.spec.ts`

**Steps:**
  1. Precondition: Start in a fresh browser session and sign in with standard_user / secret_sauce.
    - expect: The Products catalog is displayed and the Open Menu control is available.
  2. Open the navigation menu and select Logout.
    - expect: The session ends and the login page is displayed at the site root.
    - expect: The Username and Password fields and Login button are visible.
