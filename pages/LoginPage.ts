import {Locator, Page} from '@playwright/test';


 


export class LoginPage{
    readonly page : Page;
    readonly userNameInput: Locator;
    readonly passWordInput: Locator;
    readonly loginButton:Locator;
    readonly invalidCredentialErrorPopup :Locator;
    constructor(page:Page){
      this.page=page;
      this.userNameInput=page.getByRole('textbox', { name: 'Username' });
      this.passWordInput=page.getByRole('textbox', { name: 'Password' });
      this.loginButton=page.getByRole('button',{name:'Login'});
      this.invalidCredentialErrorPopup = page.getByText('Invalid credentials');
    }
    /**
     * open URL into browser
     */
    async gotoOrangeHRM(){
    await this.page.goto(`${process.env.BASE_URL}/web/index.php/auth/login`);
   }
   /**
    * To login into OrangeHRM  Application
    * @param userName 
    * @param passWord 
    */
   async loginOrangeHRM(userName:string,passWord:string){
    await this.userNameInput.fill(userName);
    await this.passWordInput.fill(passWord);
    await this.loginButton.click();
   }

}