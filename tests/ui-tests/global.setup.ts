
import {test} from '../../fixtures/common-fixture'
import{expect} from '@playwright/test'
import process from 'node:process'

test('Global Setup for Auto Login',async({page,loginPage,dashboardPage,commonUtils})=>{
    const decryptedUserName = commonUtils.decryptData(process.env.USER_NAME!)
    const decryptedPassword = commonUtils.decryptData(process.env.PASSWORD!)
    await loginPage.gotoOrangeHRM()
    await loginPage.loginOrangeHRM(decryptedUserName,decryptedPassword)
    await page.waitForURL(process.env.BASE_URL +'/web/index.php/dashboard/index')
    await expect (dashboardPage.dashboardTitleText).toHaveText('Dashboard')
    await page.context().storageState({
        path:'./playwright/.auth/auth.json'
    })

})
