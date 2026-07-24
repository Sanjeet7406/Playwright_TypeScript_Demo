import { APIRequestContext } from "@playwright/test";
import apiPathData from  '../data/api-data/api-path-data.json'
import CommonUtils from './CommonUtils'


export default class CommonApiUtils{
    private request :  APIRequestContext
    constructor(request:APIRequestContext){
         this.request = request

    }

    public async createToken(){
        const commonutilsObj = new CommonUtils()
        const apiUserName = commonutilsObj.decryptData(process.env.API_USER_NAME!) 
        const apiPassword = commonutilsObj.decryptData(process.env.API_PASSWORD!)

        const createTokenRes = await this.request.post(apiPathData.auth_path,{
            data:{
                 "username" : "apiUserName",
                 "password" : "apiPassword"
            }
        })
        const createTokenJsonRes = await createTokenRes.json()
        return createTokenJsonRes.token; 
    }
}
