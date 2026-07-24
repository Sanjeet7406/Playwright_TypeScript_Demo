
import {test as baseTest} from './common-fixture'
type HooksFixturType={
    gotoUrl: void
    logout:  void
}
export const test = baseTest.extend<HooksFixturType>({
    gotoUrl : async({loginPage}, use)=>{
        await loginPage.gotoOrangeHRM()
        await use()

    },
    logout : async({ userPage },use)=>{ 
        await use();
        await userPage.logout()

    }
})
export {expect} from  '@playwright/test'
