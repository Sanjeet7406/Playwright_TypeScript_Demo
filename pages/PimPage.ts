import { Locator, Page } from "@playwright/test";

export class PimPage{
    readonly page :Page
    readonly addPimButton : Locator
    readonly firstNameTextBox : Locator
    readonly middleNameTextBox : Locator
    readonly lastNameTexBox : Locator
    readonly saveButton : Locator
    readonly newsEmployeeNameHeading : Locator
    constructor(page:Page){
        this.page=page
        this.addPimButton = page.getByRole('button', { name: ' Add' })
        this.firstNameTextBox = page.getByRole('textbox', { name: 'First Name' })
        this.middleNameTextBox = page.getByRole('textbox', { name: 'Middle Name' })
        this.lastNameTexBox = page.getByRole('textbox', { name: 'Last Name' })
        this.saveButton = page.getByRole('button', { name: 'Save' })
        this.newsEmployeeNameHeading = page.locator('.orangehrm-edit-employee-name')


    }
    /**
     * To add the new Employee in PIM Module
     * @param firstName 
     * @param middleNae 
     * @param lastname 
     */
    async addEmployee(firstName:string,middleNae:string,lastname:string){
        await this.addPimButton.click()
        await this.firstNameTextBox.fill(firstName)
        await this.middleNameTextBox.fill(middleNae)
        await this.lastNameTexBox.fill(lastname)
        await this.saveButton.click()
    }
}
