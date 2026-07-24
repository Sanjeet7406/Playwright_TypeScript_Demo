import cryptoJS from 'crypto-js';

export default class CommonUtils{
    private  secretKey : string
    /**
     * initilizing secretKey
     */
    constructor(){
     // this.secretKey= process.env.SECRET_KEY ? process.env.SECRET_KEY :""
     if(process.env.SECRET_KEY){
        this.secretKey = process.env.SECRET_KEY
     } else {
        throw new Error('Please provide Secret key while starting execution.')
     }
    }
/**
 * Provide Encrypted Data from string
 * @param data 
 * @returns 
 */
    public encryptData(data:string){
       const encryptedData= cryptoJS.AES.encrypt(data,this.secretKey).toString()
       console.log(encryptedData)
       return encryptedData

    }
    /**
     * Provide Decrypted Data in string format
     * @param encData 
     */

    public decryptData(encData:string){
        const decryptedData = cryptoJS.AES.decrypt(encData,this.secretKey).toString(cryptoJS.enc.Utf8)
        return decryptedData
    }

}