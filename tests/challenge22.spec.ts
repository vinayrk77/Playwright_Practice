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

test("Extract employee data", async({page})=>{
    await page.goto('https://www.webdriveruniversity.com/Data-Table');
    await expect(page).toHaveTitle('WebDriver | Data Tables');
    const empTable = page.locator('#t01 tr');
    const empDetails = await empTable.all();
    const empNames: string[] = [];
    for (const detail of empDetails) {
        const cells = detail.locator('td');
        if (await cells.count() === 0) {
        continue;
    }
        const names = await cells.nth(0).innerText();
        empNames.push(names);
    }
    console.log("Employee names are",empNames);
    console.log("Total emp", empNames.length);
});

test('Find first, last and age', async({page})=>{
    await page.goto('https://www.webdriveruniversity.com/Data-Table');
    await expect(page).toHaveTitle('WebDriver | Data Tables');
    const empTable = page.locator('#t01 tr');
    const details = await empTable.all();
    const fname: string[] = [];
    const lastName: string[] = [];
    const empAge:number[] = []; 
    for(let emp of details){
        const cells = emp.locator('td');
        if(await cells.count() === 0){
            continue;
        }
        const names = await cells.nth(0).innerText();
        fname.push(names);
        const lNames = await cells.nth(1).innerText();
        lastName.push(lNames);
        const age = await cells.nth(2).innerText();
        empAge.push(Number(age));
    }
    console.log("Employee names are:", fname);
    console.log("Employee last names are:", lastName);
    console.log("Employee age is:", empAge);
    let count = 0;
    for(let i=0; i<empAge.length; i++){
        if(empAge[i] > 30){
            count++;
            console.log(`${fname[i]} ${lastName[i]} - ${empAge[i]}`);
        }
    }
    console.log("Employee older than 30 are:", count);
});

test("Extract employee first names", async({page})=>{
    await page.goto("https://demoqa.com/webtables");
    console.log('Table rows:', await page.locator('table tbody tr').count());
    console.log('React rows:', await page.locator('.rt-tr-group').count());
    await expect(page).toHaveTitle('demosite');
    const empRows = page.locator('table tbody tr');
    const empNames = await empRows.all();
    const firstNames:string [] = [];
    for(let names of empNames){
        let cells = names.locator('td');
        const name = await cells.nth(0).innerText();
        firstNames.push(name); 
    }
    console.log("Employee first names are:", firstNames);
    console.log("Total Employees are:", empNames.length);

    const firstName: string[] = [];
    const lastNames: string[] = [];
    const empAge: number[] = [];
    for(let details of empNames){
        let cells = details.locator('td');
        const names = await cells.nth(0).innerText();
        firstName.push(names);
        const lastname = await cells.nth(1).innerText();
        lastNames.push(lastname);
        const age = await cells.nth(2).innerText();
        empAge.push(Number(age));
        }
    console.log("Employee names are:", firstName);
    console.log("Employee last names are:", lastNames);
    console.log("Employees ages are:", empAge);

    let count = 0;
    for(let i=0; i<empAge.length; i++){
        if(empAge[i] > 30){
            count++;
            console.log(`${firstName[i]} ${lastNames[i]} - ${empAge[i]}`);
        }
    }
});

test("Guest user purchase flow", async({page})=>{
    await page.goto('https://automationteststore.com/');
    await expect(page).toHaveTitle('A place to practice your automation skills!');
    const searchField = page.locator('#filter_keyword');
    await expect(searchField).toBeVisible();
    await searchField.fill('Skinsheen Bronzer Stick');
    const searchButton = page.locator('.button-in-search');
    await searchButton.click();
    await expect(page).toHaveURL('https://automationteststore.com/index.php?rt=product/product&product_id=50');
    await expect(page.getByRole('link', {name: 'Skinsheen Bronzer Stick'})).toBeVisible();

    await expect(page.locator('.productname').filter({hasText: 'Skinsheen Bronzer Stick'})).toBeVisible();
    await expect(page.locator('.productfilneprice')).toHaveText('$29.50');
    await page.locator('.cart').click();
    await expect(page).toHaveURL('https://automationteststore.com/index.php?rt=checkout/cart');
    await expect(page.locator('.maintext')).toHaveText('Shopping Cart');

    await expect(page.getByRole('link', {name: 'Skinsheen Bronzer Stick'})).toBeVisible();
    await expect(page.locator('#cart_quantity50')).toHaveValue('1');
    await expect(page.locator('.total')).toHaveText('$29.50');
});

test('verify Customer banking transaction', async({page})=>{
    await page.goto('https://www.globalsqa.com/angularJs-protractor/BankingProject');
    await expect(page).toHaveTitle('XYZ Bank');

    await page.getByRole('button', {name: 'Bank Manager Login'}).click();
    await expect(page).toHaveURL('https://www.globalsqa.com/angularJs-protractor/BankingProject/#/manager');
    await page.getByRole('button', {name: 'Add Customer'}).click();
    await expect(page).toHaveURL('https://www.globalsqa.com/angularJs-protractor/BankingProject/#/manager/addCust');
    await page.getByPlaceholder('First Name').fill('Rahul');
    await page.getByPlaceholder('Last Name').fill('Sharma');
    await page.getByPlaceholder('Post Code').fill('400001');

    page.once('dialog', async dialog => {
        console.log("Dialog type is:",dialog.type());
        expect(dialog.type()).toBe('alert');
        console.log("Dialog message is", dialog.message());
        await dialog.accept();
    });
    await page.locator('button[type="submit"]').click();

    await page.getByRole('button', {name: 'Open Account'}).click();
    await expect(page).toHaveURL('https://www.globalsqa.com/angularJs-protractor/BankingProject/#/manager/openAccount');
    const customer = page.locator('#userSelect');
    await customer.selectOption('Rahul Sharma');
    await expect(customer).toHaveValue('6');
    const currency = page.locator('#currency');
    await currency.selectOption('Dollar');

    page.once('dialog', async dialog =>{
        console.log("Dialog type is:", dialog.type());
        expect(dialog.type()).toBe('alert');
        console.log("Dialog message is:", dialog.message());
        await dialog.accept();
    });
    await page.getByRole('button', {name: 'Process'}).click();

    await page.getByRole('button', {name: 'Home'}).click();
    await expect(page).toHaveURL('https://www.globalsqa.com/angularJs-protractor/BankingProject/#/login');
    await page.getByRole('button', {name: 'Customer Login'}).click();
    await expect(page).toHaveURL('https://www.globalsqa.com/angularJs-protractor/BankingProject/#/customer');
    const customerName = page.locator('#userSelect');
    await customerName.selectOption('Rahul Sharma');
    await expect(customerName).toContainText('Rahul Sharma');
    await page.getByRole('button', {name: 'Login'}).click();
    await expect(page.getByText('Welcome Rahul Sharma !')).toBeVisible();
    //console.log(await page.locator('.ng-binding').allInnerTexts());
    const accountLocator = page.locator('.ng-binding').nth(1);
    await expect(accountLocator).toHaveText('1016');
    const balanceLocator = page.locator('.ng-binding').nth(2);
    await expect(balanceLocator).toHaveText('0');
    await page.getByRole('button', {name: 'Deposit'}).click();
    await expect(page.getByText('Amount to be Deposited :')).toBeVisible();
    await page.getByPlaceholder('amount').fill('500');
    await page.locator('button[type="submit"]').click();
    await expect(balanceLocator).toHaveText('500');
    await page.getByRole('button', {name: 'Withdrawl'}).click();
    await expect(page.getByText('Amount to be Withdrawn :')).toBeVisible();
    await page.getByPlaceholder('amount').fill('300');
    await page.locator('button[type="submit"]').click();
    await expect(balanceLocator).toHaveText('200');
    await expect(page.getByText('Transaction successful')).toBeVisible();
    await page.getByRole('button', {name: 'Transactions'}).click();

    const credit = await page.locator('#anchor0 td').nth(1).innerText();
    console.log('Amount credited is:', credit);
    expect(credit).toBe('500');
    const debit = await page.locator('#anchor1 td').nth(1).innerText();
    console.log('Amount credited is:', debit);
    expect(debit).toBe('200');
});

test.only('validate if Customer opens a new browser window', async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/windows');
    await expect(page.getByRole('heading', {name: 'Opening a new window'})).toBeVisible();

    const [newTab] = await Promise.all([page.context().waitForEvent('page'), page.getByRole('link', {name: 'Click Here'}).click()]);
    await expect(newTab.getByRole('heading', {name: 'New Window'})).toBeVisible();
    await expect(newTab).toHaveURL('https://the-internet.herokuapp.com/windows/new');
    await expect(page).toHaveURL('https://the-internet.herokuapp.com/windows');
    await newTab.close();
    await expect(page.getByRole('heading', {name: 'Opening a new window'})).toBeVisible();



});