import { Page } from "@playwright/test";

export function formLocators(page: Page) {
  return {
    emailAddress: page.getByPlaceholder(
      "E-Mail Address (yardy@yarr.com will validate via ajax)",
    ),
    desiredPassword: page.locator("#test-password"),
    confirmPassword: page.locator(`//*[@id="test-confirm-password"]`),
    customerNumber: page.getByText("Customer Number"),
    dealerNumber: page.getByRole("textbox", { name: "Dealer Number" }),
    dateField: page.locator("#test-date-field"),
    randomfield: page.locator("#test-random-field"),
    urlField: page.locator("#test-url-field"),
    randomTextarea: page.locator(`//*[@id="test-random-textarea"]`),
    cardType: page.getByRole("combobox", { name: "Card Type" }),
    cardNumber: page.getByRole("textbox", { name: "Card Number" }),
    cardCVV: page.getByPlaceholder("3 or 4 Digits"),
    expirationMonth: page.locator("#test-card-month"),
    expirationYear: page.locator(`//*[@id="test-card-year"]`),

    regularCheckbox: page.getByRole("checkbox", {
      name: "Just a regular single checkbox",
    }),
    receiveMailYes: page.locator("#test-save-email-yes"),
    receiveMailNo: page.locator("#test-save-email-no"),
    termsOfService: page.locator(`//*[@id="test-terms-service"]`),
    moreStuff: page.locator(`//*[@id="test-terms-service-more"]`),
    signUpBTN: page.getByText("Sign Up"),
  };
}
