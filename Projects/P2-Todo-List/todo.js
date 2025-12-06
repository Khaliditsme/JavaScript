


const input = document.getElementById("input");
const btn = document.getElementById("btn");
const newtask = document.getElementById("newtask");

const add = ()=>{
    if(input.value===''){
        alert("Please Add the Task");
        return;
    }
    const p = document.createElement("p");
    const div = document.createElement("div");
    const delbtn = document.createElement("button");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    p.innerText=input.value;
    delbtn.innerText = "Delete";
    delbtn.classList.add("smallbtn");
    div.append(checkbox);
    div.append(p);
    div.append(delbtn);
    div.classList.add("newtask");
    newtask.appendChild(div);
    
    delbtn.addEventListener("click",()=>{
        newtask.removeChild(div);
    });

    checkbox.addEventListener("change",()=>{
        p.style.textDecoration = checkbox.checked ? "line-through" : "none";
    })
    
}

btn.addEventListener("click",add);