
import {test,expect} from '../../fixtures/hooks-fixture'
import apiPathData from '../../data/api-data/api-path-data.json'
import restfulApiData from '../../data/api-data/restful-booker-api-module-data.json'



// test('API Testing ',async({request})=>{
//     const bookingIds=await request.get('booking')
//     const body=await bookingIds.json()
//     console.log(bookingIds)
// })
// test('Api test2',async({request})=>{
//     const bookingDetails=await request.get('booking/1')
//     console.log(await bookingDetails.json())
// })

test("Id-8 [Restful-Booker>Booking]Verify that the user is able to fetch all the booking Ids using GET API and receive valisd response.",{


    tag :['@API','@UAT'],
    annotation:{
        type :'Test Case Link',
        description:'Link of the Test cases'
     }


 },async({request})=>{
  const bookingIdsRes= await  request.get(apiPathData.booking_path)
  const bookingIdsJsonRes=await bookingIdsRes.json()
  console.log(bookingIdsJsonRes) 
  expect(bookingIdsRes.status()).toBe(200)
  expect(bookingIdsRes.statusText()).toBe('OK')
  //expect(bookingIdsRes.ok()).toBeTruthy()
  expect(bookingIdsRes.headers()['content-type']).toBe(restfulApiData.content_type)
  // Response body is not empty
  expect(bookingIdsJsonRes).not.toBeNull()
 })
test('Id-9 [Restful-Booker>Booking] Verify that the user is able to fetch bookingn details for a booking ID using GET API and receive valid response',{
tag :['@API','@UAT'],
annotation:{
    type : 'Test Case Link',
    description: 'Link of the test Cases'
}
},async({request})=>{

    const bookingRes = await request.get(`${apiPathData.booking_path}/${restfulApiData.booking_id}`)
    const bookingjsonResponse = await bookingRes.json()
    console.log(bookingjsonResponse)
    expect(bookingRes.status()).toBe(200)
    expect(bookingRes.statusText()).toBe('OK')
    expect(bookingRes).not.toBeNull()
    expect(bookingjsonResponse.firstname).toEqual(restfulApiData.firstname)


})
test('Id-10[Restful-Booker>Booking]Verify that the user is able to Create new booking using Post API and receive valid response.',{
      tag :['@API','@UAT'],
      annotation:{
        type :'Test Case Link',
        description:'Link of the Test cases'
     }


},async({request})=>{
    const createBookingRes = await request.post(apiPathData.booking_path,{
        data: restfulApiData.create_booking
    })
    const createBookingJsonRes = await createBookingRes.json()
    expect(createBookingRes.status()).toBe(200)
    expect(createBookingJsonRes.booking).toMatchObject(restfulApiData.create_booking)

})
test('Id-11[Restful-Booker]Verify that the use is able to update existing booking using API and receive valid response.',{
tag :['@API','@UAT'],
      annotation:{
        type :'Test Case Link',
        description:'Link of the Test cases'
      }
},async({request, commonApiUtils})=>{
    const tokenValue = await commonApiUtils.createToken()
   const updateBookingRes =  await request.put(`${apiPathData.booking_path}/${restfulApiData.booking_id2}`,{
    headers :{
        Cookie :`token=${tokenValue}`
    },
        data:restfulApiData.update_booking
   })
   const updateJsonBookingRes = await updateBookingRes.json()
   console.log(updateJsonBookingRes)
   expect(updateBookingRes.status()).toBe(200)
   expect(updateJsonBookingRes).toMatchObject(restfulApiData.update_booking)

})

test('Id-12-[Restful-Booker>Booking]Verify that the user is able to partially update existing booking using PATCH API and receive valid response',{
     tag :['@API','@UAT'],
      annotation:{
        type :'Test Case Link',
        description:'Link of the Test cases'
      }
},async({request,commonApiUtils})=>{
    const apiToken = await commonApiUtils.createToken()

    const partialUpadateBookingRes = await request.patch(`${apiPathData.booking_path}/${restfulApiData.booking_id2}`,{
        headers :{
            Cookie : `token=${apiToken}`
        },
        data : restfulApiData.upadte_partial_booking


    })
    const partialUpdateJsonRes = await partialUpadateBookingRes.json()
    expect(partialUpadateBookingRes.status()).toBe(200)
    expect(partialUpdateJsonRes.firstname).toMatch(restfulApiData.upadte_partial_booking.firstname)
    expect(partialUpdateJsonRes.lastname).toMatch(restfulApiData.upadte_partial_booking.lastname)



})
test('Id-13 [Restful-booker >Booking] Verify that the user is able to delete existing booking using DELETE API and receive valid response',{
     tag :['@API','@UAT'],
      annotation:{
        type :'Test Case Link',
        description:'Link of the Test cases'
      }
},async({request,commonApiUtils})=>{
    const apiToken =await commonApiUtils.createToken()
    const deleteBookingRes = await request.delete(`${apiPathData.booking_path}/${restfulApiData.booking_id3}`,{
        headers :{
            Cookie :`token=${apiToken}`
        }
    })
    expect(deleteBookingRes.status()).toBe(201)
    expect(deleteBookingRes.statusText()).toBe('Created')
    const getBookingRes = await request.get(`${apiPathData.booking_path}/${restfulApiData.booking_id3}`)
    expect(getBookingRes.status()).toBe(404)
    expect(getBookingRes.statusText()).toBe('Not found')

})




 







