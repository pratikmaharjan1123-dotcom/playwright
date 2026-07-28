const {test, expert} = require('@playwright/test');

test ('fill student registration form' , async ({page})  =>{

    await page.goto('https://www.qa-practice.com/forms/practice-form');
    //first name
    await page.getByPlaceholder('First name').fill('Pratik');
    //move  to last name field

    //last name
    await page.getByPlaceholder('Last name').fill('Maharjan');

    //Email
    await page.getByPlaceholder('name@example.com').fill('mhrzn@example.com');

    //Gender
    await page.locator('#gender_0').check();
    
    //Mobile Number
    await page.locator('#userNumber').fill('9875645645');

  // Subjects
  await page.getByPlaceholder('Type to search subjects...').fill('Maths');
  await page.keyboard.press('Enter');

  await page.getByPlaceholder('Type to search subjects...').fill('English');
  await page.keyboard.press('Enter');

  // Hobbies
  await page.getByLabel('Music').check();
  await page.getByLabel('Sports').check();
  await page.getByLabel('Reading').check();

  // Current Address
  await page.locator('textarea').fill('ason , kathmandu');

  //State
  await page.locator('.custom-dropdown-control').nth(0).click();
  await page.locator('.custom-dropdown-option',{ hasText: 'NCR'}).click();

  //
  await page.locator('.custom-dropdown-control').nth(1).click();
  await page.locator('.custom-dropdown-option',{ hasText: 'Delhi'}).click();

  // Submit
  //await page.locator('#submit').click();
    // Submit
  await page.getByRole('button', { name: 'Submit' }).click();

  // Verify success 
  await expect(page.getByText('Thanks for submitting the form')).toBeVisible();


})