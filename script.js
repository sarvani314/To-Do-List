var container=document.querySelector(".container")
var btn=document.querySelector("#btn")
var task=document.querySelector("#task")
var tasklist=document.querySelector("#task-list")


btn.addEventListener('click',()=>{
    let temp=task.value 
    if(temp){
            let ele=document.createElement("li")
            ele.innerHTML=temp
            tasklist.appendChild(ele)
            ele.addEventListener('click',()=>{
                ele.classList.toggle("completed")}
            )
       }
        
        task.value=" " 
    })