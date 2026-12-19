async function get_data(){
    try {
        await fetch("https://jsonplaceholder.typicode.com/posts?userId=1&_limit=10")
        .then((response)=>{
            return response.json()
        })
        .then((data)=>{
            let body=document.getElementById("body")
            data.forEach(element => {
                let div = document.createElement("div")
                div.innerHTML = `<h1>${element.title}</h1>
                                <p>${element.body}</p>`
                body.appendChild(div)
            });
        })
    } catch (error) {
        console.log("Error while fetchind data",error)
    }
}

document.getElementById("btn-display").addEventListener("click",function(){
    get_data()
})