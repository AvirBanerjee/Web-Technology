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

        if(str==""){
            str="abc"
        }

        for (let i = 0;i<=lenght; i++) {
            let random=Math.floor(Math.random() * str.length)
            password+=str[random]
        }
        holder.innerText=password

    }
    let savePassword=()=>{
        let appName=document.getElementById("app-name").value
        let appPassword=document.getElementById("app-password").value
        let passwords=JSON.parse(localStorage.getItem("passwords")) || []
        let password_data={
            id:Date.now(),
            appname:appName,
            appassword:appPassword
        }
        passwords.push(password_data)
        localStorage.setItem("passwords",JSON.stringify(passwords))

    }
    let display_pass=()=>{
        let div=document.getElementById("display-pass")
        let data =JSON.parse(localStorage.getItem("passwords"))
        data.forEach((element) => {
            let p= document.createElement("p")
            let p2=document.createElement("p")
            p.innerText=element.appassword
            p2.innerText=element.appname
            div.appendChild(p)
            div.appendChild(p2)
            
        });
    }
    document.getElementById("generator").addEventListener("submit",(e)=>{
        e.preventDefault()
        generate_Password()
    })
    document.getElementById("save-password").addEventListener("submit",(e)=>{
        e.preventDefault()
        savePassword()
        display_pass()
    })
    document.getElementById("Clear").addEventListener("click",function(){
        localStorage.clear()
        display_pass()
    })
    
})
