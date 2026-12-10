let user = {
    name:"avir",
    EmployeeId:6703,
    email:"ashutoshbanerjee929@microsoft.com",
    working_hours:4.5,
    rating:[4.5,6.7,3.4,7.8,5.5],
    Techstack:{
        full_stack:"node",
        Cloud:"Azure",
    },
    greet:()=>{
        console.log("user data")
    }
}
val="name"
console.log(user[val])
console.log(user["EmployeeId"])
console.log(user["Techstack"]["full_stack"])

user.name = "kuch bhi"
console.log(user.name)
user.greet()

const student = new Object({
    name:"avir",
    roollno:6978
})
const arr = new Array([5,6,7,8,9,0])

console.log(Object.keys(student))
console.log(Object.values(student))
console.log(Object.entries(student))

