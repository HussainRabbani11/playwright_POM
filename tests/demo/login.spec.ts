import {test, expect} from '@playwright/test';
import {LoginPage} from '../../page/Login.ts';   

test('login with valid credentials', async ({page}) => {

  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.page.pause();
  await loginPage.login('tomsmith', 'SuperSecretPassword!');      
  
  // await page.goto('https://the-internet.herokuapp.com/login');
  //   await page.getByLabel('Username').fill('tomsmith');
  //   await page.getByLabel('Password').fill('SuperSecretPassword!');
  //   await page.getByRole('button', {name: 'Login'}).click();    
});