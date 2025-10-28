const { Builder, By, until } = require("selenium-webdriver");
const { expect } = require("chai");
require("chromedriver");

describe("SauceDemo Web UI Automation", function () {
  this.timeout(30000);
  let driver;

  before(async function () {
    driver = await new Builder().forBrowser("chrome").build();
    await driver.manage().window().maximize();
  });

  after(async function () {
    await driver.quit();
  });

  it("should login successfully", async function () {
    await driver.get("https://www.saucedemo.com/");
    await driver.findElement(By.id("user-name")).sendKeys("standard_user");
    await driver.findElement(By.id("password")).sendKeys("secret_sauce");
    await driver.findElement(By.id("login-button")).click();

    const inventory = await driver.wait(
      until.elementLocated(By.id("inventory_container")),
      5000
    );
    expect(await inventory.isDisplayed()).to.be.true;
  });

 it("should sort products from A to Z", async function () {
  // Klik dropdown sort
  const dropdown = await driver.findElement(By.css(".product_sort_container"));
  await dropdown.click();

  // Pilih opsi A-Z (value = az)
  const optionAZ = await driver.findElement(By.css("option[value='az']"));
  await optionAZ.click();

  // Tunggu sorting selesai
  await driver.sleep(2000);

  // Ambil semua item (fresh)
  const elements = await driver.findElements(By.css(".inventory_item_name"));
  const names = [];

  for (let el of elements) {
    names.push(await el.getText());
  }

  console.log("Actual:", names);

  const sortedNames = [...names].sort();
  console.log("Sorted:", sortedNames);

  expect(names).to.deep.equal(sortedNames);
 });


});
