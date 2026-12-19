function fetch_user(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            let permisssion=true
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
console.log("helooo")
fetch_user()
.then((data)=>{
    console.log(data)
    return "data from previus then"
}) //reslove
.then((value)=>{
    console.log(value)
})
.catch((error)=>{
    console.log(error)
}) // reject
.finally(()=>{
    console.log("finaly will work allways")
})
console.log("done")