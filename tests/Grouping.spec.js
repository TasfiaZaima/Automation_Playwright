const {test, expect}= require ('@playwright/test')


test.describe('Group1',()=>{

test('Test1',async ({page})=>{
    console.log('this is test1 .....')
    
})

test('Test2',async ({page})=>{
    console.log('this is test1 .....')
    
})

})

test.describe('Group2',()=>{
test('Test3',async ({page})=>{
    console.log('this is test1 .....')
    
})

test('Test4',async ({page})=>{
    console.log('this is test1 .....')
    
})

})



