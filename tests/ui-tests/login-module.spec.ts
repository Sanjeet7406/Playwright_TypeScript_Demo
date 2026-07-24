
import {test,expect} from '../../fixtures/hooks-fixture'
import  loginModuleData from '../../data/Ui-data/login-module-data.json'
import process from 'node:process'



test.use({
    storageState :{
        cookies:[],
        origins :[]
    }
})

test('[login] verify that the user cannot log in with an invalid Password',{
    tag:['@UI','@UAT'],
    annotation:{
        type:'Test Case Link',
        description:''
       
    }
},async({gotoUrl, loginPage,commonUtils})=>{
    const username= commonUtils.decryptData(process.env.USER_NAME!)
    await loginPage.loginOrangeHRM(username,loginModuleData.wrong_password)
   // await expect(loginPage.invalidCredentialErrorPopup).toHaveText(loginModuleData.invalid_credential_text)
   await expect(loginPage.invalidCredentialErrorPopup).toHaveText("qwerty")
    await expect(loginPage.userNameInput).toBeVisible()
})

test.describe('Invalid Login Test',{
    tag:'@InvalidLogin',
    annotation:{
        type:'Story Link',
        description:'Link Of Story'

    }
},()=>{
    test('[login] verify that the user cannot log in with an invalid Username',{
    tag:['@UI','@UAT'],
    annotation:{
         type:'Test Case Link',
         description:'' 
    }
},async({gotoUrl, loginPage,commonUtils})=>{
    const Password = commonUtils.decryptData(process.env.PASSWORD!)
    await loginPage.loginOrangeHRM(loginModuleData.wrong_username,Password)
    await expect(loginPage.invalidCredentialErrorPopup).toHaveText(loginModuleData.invalid_credential_text)
    await expect(loginPage.userNameInput).toBeVisible()
})

test('[login] verify that the user cannot log in with an invalid Username and invalid password',{
    tag:['@UI','@DEV'],
    annotation:{
         type:'Test Case Link',
         description:''
    }
},async({gotoUrl, loginPage,commonUtils})=>{
    
    await loginPage.loginOrangeHRM(loginModuleData.wrong_username,loginModuleData.wrong_password)
    await expect(loginPage.invalidCredentialErrorPopup).toHaveText(loginModuleData.invalid_credential_text)
    await expect(loginPage.userNameInput).toBeVisible()
})


})
test('[Login]Verify that the user can login with valid username and password',{
    tag:['@VISUAL','@UI','@UAT'],
    annotation:{
        type:'Test Case Link',
        description:'Link Of Test case'
    }
},async({gotoUrl, loginPage,commonUtils,leftNavigationPage})=>{
    const username = commonUtils.decryptData(process.env.USER_NAME!) 
    const Password = commonUtils.decryptData(process.env.PASSWORD!)
    await loginPage.loginOrangeHRM(username,Password)
    await expect(leftNavigationPage.orangeHrmLogo).toHaveScreenshot('OrangeHrmBrandLogo.png')
    await expect(leftNavigationPage.leftNavigationPanel).toHaveScreenshot('LeftNavPanel.png')
})

