import { Page } from "@playwright/test";

export async function navigateToHotelList(page: Page): Promise<void> {
  const hotelList = page.getByRole("button", {
    name: "Megnézem a teljes listát",
  });

  await hotelList.click();
}

export async function selectHotel(page: Page): Promise<void> {
  const hotel = page.locator(".card").filter({ hasText: "panzió" }).first();

  const button = hotel.getByRole("button", { name: "Megnézem" });
  await button.click();
}
