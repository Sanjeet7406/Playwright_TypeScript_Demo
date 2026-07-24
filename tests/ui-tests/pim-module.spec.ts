import {test,expect} from '../../fixtures/hooks-fixture'
import pimData from '../../data/ui-data/pim-module-data.json'
import CommonUtils from '../../utils/CommonUtils'
test('[PIM]verify that a new employee is successfully created under the PIM module',{
    tag:['@UI','@UAT'],
    annotation:{
        type:'Test Case Link',
        description:''
    }
}, async({gotoUrl,leftNavigationPage,pimPage})=>{
   
    await test.step('Open PIM module',async()=>{
        await leftNavigationPage.openPimModule()

    })
    await test.step('Add Employee In PIM Module',async()=>{
    await pimPage.addEmployee(pimData.first_name,pimData.middle_name,pimData.last_name)
    await expect(pimPage.newsEmployeeNameHeading).toHaveText(`${pimData.first_name} ${pimData.last_name}`)
   
    })
    
})



