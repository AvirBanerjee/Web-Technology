//example=1
let btn=document.getElementById("changeTextButton")
btn.addEventListener("click",function(){
    let hold=document.getElementById("myParagraph")
    hold.textContent = "ho gyaaa bhai!!!!!"
})

//example=2
document.getElementById("highlightFirstCity")
.addEventListener("click",
    function(){
    document.getElementById("citiesList")
    .firstElementChild
    .className="highlight"
}
)
//example=3
document.getElementById("changeOrder").addEventListener("click",function(){
    document.getElementById("coffeeType").innerText="Espresso"
})

//example=4
document.getElementById("addNewItem").addEventListener("click",function(){
    let parent=document.getElementById("shoppingList")
    let new_item=document.createElement("li")
    new_item.textContent = "butter"
    parent.appendChild(new_item)
})

//exapmle=5
document.getElementById("removeLastTask").addEventListener("click",function(){
    let target=document.getElementById("taskList")
    let item=target.lastElementChild
    item.className="hidden"
    console.log()
})

//example=6
document.getElementById("clickMeButton").addEventListener("click",function(e){
    console.log(e)
})