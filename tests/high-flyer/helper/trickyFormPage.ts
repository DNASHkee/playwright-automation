import { Page } from "@playwright/test";

export function trickyFormPage(page: Page) {
  return {
    URL: "https://high-flyer.hu/selenium/trickyforms.html",
    phoneNumber: page.getByLabel("Phone Number: "),
    firstName: page.getByLabel("First Name: "),
    roleInCompany: page.getByLabel("Role in Company: "),
    email: page.getByLabel("Email: "),
    lastName: page.getByLabel("Last Name: "),
    companyName: page.getByLabel("Company Name: "),
    address: page.getByLabel("Address: "),
    submitButton: page.getByRole("button", { name: "Submit" }),
    firstNameCol: page.getByRole("columnheader", { name: "First Name" }),
    tableCells: page.getByRole("cell"),
  };
}
