# Tricentis Demo Web Shop Core User Operations Test Plan

## Application Overview

A UI test plan for https://demowebshop.tricentis.com covering account registration and access, category and search-based product discovery, product configuration and comparison, wishlist navigation, cart maintenance, and guest checkout through order confirmation. Start each scenario in a fresh browser session with an empty cart. Use synthetic customer/address data, unique email addresses for account-creation scenarios, and the site's demo-only payment choices; do not use real personal or payment information.

## Test Scenarios

### 1. 1. Customer account access

**Seed:** `tests/seed.spec.ts`

#### 1.1. Validate required registration fields and create a customer account

**File:** `tests/demowebshop/account-registration.spec.ts`

**Steps:**
  1. Precondition: Start in a fresh browser session with no signed-in customer and no account data shared with other tests.
    - expect: The homepage displays Register, Log in, Shopping cart (0), Wishlist (0), category navigation, and Search.
  2. Open Register and submit the form without entering any values.
    - expect: The registration form remains open.
    - expect: Required validation is displayed for first name, last name, email, password, and password confirmation.
  3. Choose a gender, enter first and last names, a unique test email address, and matching password and confirmation values, then submit Register.
    - expect: Registration succeeds and a registration-completed confirmation is displayed.
    - expect: The customer is signed in and the account/logout navigation is available.

#### 1.2. Reject invalid credentials, sign in with a registered account, and sign out

**File:** `tests/demowebshop/account-login-logout.spec.ts`

**Steps:**
  1. Precondition: Start in a fresh logged-out browser session with an isolated test customer account available; the account may be registered as setup using a unique email address.
    - expect: The login page exposes Email, Password, Remember me, Log in, and Forgot password controls.
  2. Submit an unknown email or incorrect password.
    - expect: Login is rejected with a visible error message and the customer remains logged out.
  3. Enter the test account's valid email and password, optionally select Remember me, and submit Log in.
    - expect: The customer is authenticated and the header shows account and Log out navigation.
    - expect: The customer's cart and wishlist counts remain consistent with the fresh test state.
  4. Select Log out.
    - expect: The customer is signed out and Register and Log in are shown again.

### 2. 2. Product browsing and search

**Seed:** `tests/seed.spec.ts`

#### 2.1. Browse categories and use product list controls

**File:** `tests/demowebshop/catalog-browsing.spec.ts`

**Steps:**
  1. Precondition: Start at the homepage in a fresh browser session with an empty cart.
    - expect: Top navigation includes Books, Computers, Electronics, Apparel & Shoes, Digital downloads, Jewelry, and Gift Cards.
    - expect: Featured products and search are available.
  2. Open Computers, then open its Desktops subcategory.
    - expect: The Desktops catalog is displayed with six products and breadcrumb navigation.
    - expect: In-stock items expose Add to cart; unavailable items do not expose an active Add to cart action.
  3. Change the view between Grid and List, sort by Name A to Z and Price Low to High, and change page size among the offered values.
    - expect: The selected view, ordering, and page size are reflected in the catalog.
    - expect: The displayed products match the selected price or name order and page-size limit.
  4. Select the Under 1000.00 price filter, then select another price range and return to the unfiltered catalog.
    - expect: Each selected price range updates the displayed product set accordingly.
    - expect: Returning to the unfiltered catalog restores the category products.

#### 2.2. Search for products, handle no results, and inspect product details

**File:** `tests/demowebshop/search-and-product-details.spec.ts`

**Steps:**
  1. Precondition: Start at the homepage with a fresh browser session and empty cart.
    - expect: The Search store textbox and Search action are visible.
  2. Search for laptop.
    - expect: Search results include the 14.1-inch Laptop product.
  3. Open Advanced search, select category/manufacturer filters as applicable, enable description search, and submit a matching keyword.
    - expect: The advanced search options include category, manufacturer, automatic subcategory search, price range, and product-description search.
    - expect: Results reflect the entered keyword and enabled filters.
  4. Search for a deliberately unmatched term.
    - expect: A no-results message is displayed and no unrelated product is presented as a match.
  5. Open the 14.1-inch Laptop details from the matching result.
    - expect: The product detail shows its name, description, availability, reviews, price, quantity input, specifications, Add to cart, Email a friend, and Add to compare list actions.

#### 2.3. Validate required options and add a configured computer

**File:** `tests/demowebshop/configure-product.spec.ts`

**Steps:**
  1. Precondition: Start in a fresh browser session with an empty cart and open Computers > Desktops > Build your own computer.
    - expect: The product page displays price, stock status, quantity, and configuration options for processor, RAM, HDD, operating system, and optional software.
  2. Click Add to cart without selecting the required HDD option.
    - expect: The product is not added and a validation message asks the shopper to select an HDD.
  3. Select a processor, RAM amount, HDD, and operating system; optionally toggle software choices and set quantity to 2.
    - expect: Selected options and quantity are retained.
    - expect: The product price updates to reflect selected paid options and quantity.
  4. Add the configured computer to the cart.
    - expect: An add-to-cart confirmation is shown and the header cart count increases by the selected quantity.

### 3. 3. Product comparison and wishlist

**Seed:** `tests/seed.spec.ts`

#### 3.1. Compare products and clear the comparison list

**File:** `tests/demowebshop/product-comparison.spec.ts`

**Steps:**
  1. Precondition: Start in a fresh browser session with an empty comparison list.
    - expect: Product details expose an Add to compare list action.
  2. Add two different products to the comparison list, opening the second product from a category or search result.
    - expect: The Compare products page lists both selected products in separate columns and displays their product specifications and prices.
  3. Clear the comparison list.
    - expect: The comparison table is empty and the Clear list action is no longer needed.

#### 3.2. Open an empty wishlist

**File:** `tests/demowebshop/wishlist.spec.ts`

**Steps:**
  1. Precondition: Start in a fresh browser session with Wishlist (0).
    - expect: The header exposes Wishlist (0).
  2. Open Wishlist.
    - expect: The Wishlist page is displayed and shows “The wishlist is empty!”.

### 4. 4. Shopping cart management

**Seed:** `tests/seed.spec.ts`

#### 4.1. Update cart quantity, remove a product, and continue shopping

**File:** `tests/demowebshop/cart-quantity-removal.spec.ts`

**Steps:**
  1. Precondition: Start with a fresh browser session and empty cart; add an in-stock product with quantity 1.
    - expect: The header cart count is 1 and the product is present in the cart.
  2. Open Shopping cart, change the product quantity to 2, and select Update shopping cart.
    - expect: The cart retains the product with quantity 2.
    - expect: The line total and cart count are recalculated for two units.
  3. Select the product's Remove checkbox and update the cart.
    - expect: The product is removed and the cart displays its empty state with a zero item count.
  4. Select Continue shopping.
    - expect: The product catalog or home page is displayed and the cart remains empty.

#### 4.2. Validate coupon handling and estimate shipping

**File:** `tests/demowebshop/cart-coupons-shipping.spec.ts`

**Steps:**
  1. Precondition: Start with a fresh browser session and one in-stock product in the cart.
    - expect: The cart displays discount-code, gift-card, and estimate-shipping controls, along with subtotal, shipping, tax, total, and terms of service.
  2. Submit an invalid coupon code.
    - expect: The cart remains intact and an error explains that the coupon is invalid or cannot be applied.
    - expect: The order subtotal is unchanged.
  3. Choose a destination country, state/province when applicable, and postal code, then request an estimate.
    - expect: Shipping estimates are displayed for the chosen destination without changing the cart contents.
  4. Attempt Checkout while the terms checkbox is unchecked, dismiss the terms dialog, then check the terms checkbox.
    - expect: Checkout is blocked by a Terms of service dialog stating “Please accept the terms of service before the next step.”
    - expect: The dialog can be dismissed and the checkbox can be selected.

### 5. 5. Guest checkout and order placement

**Seed:** `tests/seed.spec.ts`

#### 5.1. Complete a guest purchase from cart through order confirmation

**File:** `tests/demowebshop/guest-checkout.spec.ts`

**Steps:**
  1. Precondition: Start in a fresh logged-out browser session, add one in-stock product to the cart, and accept the terms of service.
    - expect: The cart contains the selected product and Checkout is available.
  2. Select Checkout, then choose Checkout as Guest on the sign-in page.
    - expect: The guest checkout page opens with Billing address, Shipping address, Shipping method, Payment method, Payment information, and Confirm order steps.
  3. Submit the billing form with required fields blank.
    - expect: Checkout remains on Billing address and required-field validation is shown.
  4. Enter synthetic first and last names, an example.test email address, country, state/province when required, city, street address, postal code, and phone number; continue using the entered billing address as the shipping address.
    - expect: Billing details are accepted and the shipping-address step allows the billing address to be reused or a new address to be entered.
  5. Continue with the selected shipping address and inspect shipping methods.
    - expect: Ground, Next Day Air, and 2nd Day Air options are shown with their displayed fees; a shipping option must be selected to continue.
  6. Choose a demo payment method such as Cash On Delivery or Check / Money Order and continue.
    - expect: The selected method is retained and its displayed fee is reflected in the order total.
    - expect: Credit-card entry, when selected, exposes card type, cardholder, card number, expiry month/year, and card-code fields.
  7. Review the order and confirm it using only demo/test data.
    - expect: The confirmation summary contains the selected product, billing/shipping details, shipping and payment methods, and recalculated totals.
    - expect: The order is successfully placed and an order confirmation/reference is displayed.
    - expect: The cart is empty after completion.
