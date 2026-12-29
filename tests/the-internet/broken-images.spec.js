/**
 * Image Validation Tests
 *
 * Coverage:
 * - Image count validation
 * - HTTP response status validation
 */

import { test, expect } from "@playwright/test";

test("TC001 - Verify the total number of images on the page", async ({
  page,
}) => {
  await page.goto("https://the-internet.herokuapp.com/broken_images");

  const imgFinder = page.locator("img"); // Find all images
  const imgCount = await imgFinder.count(); // Count images

  expect(imgCount).toBe(4); // Expect exactly 4 images
});

test("TC002 - Verify the number of images in the example section", async ({
  page,
}) => {
  await page.goto("https://the-internet.herokuapp.com/broken_images");

  const imgFinder = page.locator(".example img"); // Find section images
  const imgCount = await imgFinder.count();

  expect(imgCount).toBe(3);
});

test.fail(
  "TC003 - Verify HTTP status codes of all images in the example section",
  async ({ page, request }) => {
    await page.goto("https://the-internet.herokuapp.com/broken_images");

    const imgFinder = page.locator(".example img");
    const imgCount = await imgFinder.count();

    expect(imgCount).toBe(3);

    for (let i = 0; i < imgCount; i++) {
      const currentImage = imgFinder.nth(i); // Select image by index
      const imageSrc = await currentImage.getAttribute("src"); // Get src attribute

      const imgUrl = "https://the-internet.herokuapp.com/" + imageSrc;

      const response = await request.get(imgUrl); // Send HTTP GET request
      const responseCheck = response.status(); // Get HTTP status code

      expect.soft(responseCheck).toBe(200); // Continue on assertion failure
    }
  },
);
