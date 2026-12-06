import{test, expect, Locator} from "@playwright/test"
import { join } from "node:path";

test("Extract product details", async({page})=>{

    await page.goto('https://www.scrapingcourse.com/ecommerce');
    await expect(page).toHaveTitle('Ecommerce Test Site to Learn Web Scraping – ScrapingCourse.com');

    const allProducts:Locator = page.locator('#product-list');
    const productName = await allProducts.locator('.product-name').allInnerTexts();
    console.log(productName);
    const productPrice = await allProducts.locator('[data-products="price"]').allInnerTexts();
    console.log(productPrice);
    //Store the extracted prices in a number[] array.
    const prices: number[] = [];
    for(const price of productPrice){
        const convertedPrice = Number(price.replace('$', ''));
        prices.push(convertedPrice);
    }
    console.log(prices);

    //Count how many products cost more than $50.
    let count = 0;
    for(let price of prices){
        if(price > 50){
            count++
        }
    }
    console.log("products that cost more than $50 are", count);    
    //Print the product names and prices, followed by the count.
    for(let i=0; i<productName.length; i++){
        console.log(`Product: ${productName[i]} | Prices: ${productPrice[i]}`);
    }
});

test("Select the days", async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/');
    await expect(page).toHaveTitle('Automation Testing Practice');

    const daysToSelect = ['Monday', 'Wednesday', 'Friday'];
    const checkBoxes = daysToSelect.map(days => page.getByLabel(days));
    let count = 0;

    for(let day of checkBoxes){
        await day.check();
        await expect(day).toBeChecked();
        count++
    }
    console.log('Checkboxes selected are:', count);
    console.log('Selected days are:',daysToSelect.join(", "));
    console.log('Total count:', count);
});

test("Handel dropdowns and extract values", async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/');
    await expect(page).toHaveTitle('Automation Testing Practice');
    const countryDropdown = page.locator('#country');
    await countryDropdown.selectOption('india');
    await expect(countryDropdown).toHaveValue('india');
    const allCountries = (await countryDropdown.locator('option').allInnerTexts()).map(country => country.trim());
    console.log(allCountries);
    console.log("All countries names:", allCountries);
    console.log('Total countries:', allCountries.length);
});

test.only("Extract employee data", async({page})=>{
    await page.goto('https://www.webdriveruniversity.com/Data-Table/');
    await expect(page).toHaveTitle('WebDriver | Data Tables');
    const empTable = page.locator('table#t01');
    const employeeRows = empTable.locator('tr');
    const employeeNames: string[] = [];
    const employeeAges: string[] = [];
    // Store names and ages in separate arrays.
    for(let i = 1; i < await employeeRows.count(); i++){
        const cells = await employeeRows.nth(i).locator('td').allInnerTexts();
        employeeNames.push(`${cells[0]} ${cells[1]}`);
        employeeAges.push(cells[2]);
    }
    console.log('Employee names:', employeeNames);
    console.log('Employee ages:', employeeAges);

});