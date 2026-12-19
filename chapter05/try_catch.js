function fetch_user(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
        let permisssion=false
        if(permisssion){
            resolve({
                "name":"avir",
                "e-mail":"lnwdnvklwn@gmail.com",
                "message":"data fetched succesfully"
            })
        }
        else{
            reject("Error while fecthing data")
        }
        },3000)
    })
}    

async function get_data(){
    try { //.then
        let data=await fetch_user()
        console.log(data)
        console.log("User data fetched succesfully!!")
    } catch (e) { //.catch
        // console.log("error found:",e)
        
    }finally{ //.finally
        console.log("will work always")
    }
    
}
console.log("Hello")

get_data()
console.log("Done")
