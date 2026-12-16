document.addEventListener("DOMContentLoaded",()=>{
    let generate_Password=()=>{
        let str=""
        let password=""
        let upperCase=document.getElementById("upper").checked
        let lowwerCase=document.getElementById("lower").checked
        let Numbers=document.getElementById("num").checked
        let SpecialChar=document.getElementById("special-char").checked
        let lenght=document.getElementById("lenght").value
        let holder=document.getElementById("password-holder")
        
        if(upperCase){
            str+="ABCDEFGHIJKLMNOPQRSTUVWXYZ"
        }

        if(lowwerCase){
            str+="abcdefghijklmnopqrstuvwxyz"
        }
        if(Numbers){
            str+="0123456789"
        }
        if(SpecialChar){
            str+="!@#$%^&*"
        }
        for (let i = 0;i<=lenght; i++) {
            let random=Math.floor(Math.random() * str.length)
            password+=str[random]
        }
        console.log(password)
        holder.innerText=password

    }
    generate_Password() 
})
