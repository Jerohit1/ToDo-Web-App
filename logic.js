const typeArea = document.getElementById("input");
const addBtn = document.getElementById("btn");
const ol = document.querySelector("ol");

function addTask (){
    if(typeArea.value === "") {
        alert("Please Enter A Task or You May be Idiot");
    } else {
        let newTask = document.createElement("li");
        newTask.innerHTML = `${typeArea.value} <i class="fa-solid fa-square-minus"></i>`;
        ol.appendChild(newTask);
        typeArea.value = "";
        newTask.querySelector("i").addEventListener("click", remove);
        function remove() {
            newTask.remove();
        }

    }
    
}

addBtn.addEventListener("click", addTask);

typeArea.addEventListener("keydown", function(event) {
    if(event.key === "Enter") {
        addTask();
    }
});