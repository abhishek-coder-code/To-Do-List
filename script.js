const inputBox = document.getElementById("input-box");
const list = document.getElementById("list");

function AddTask() {
    if (inputBox.value === '') {
        alert("please write somethings");
    }
    else {
        let li = document.createElement("li");
        li.innerHTML = inputBox.value;
        list.appendChild(li);
        let span = document.createElement("span");
        span.innerHTML = "\u00d7";
        li.appendChild(span);

    }

    inputBox.value = ''
    saveData();
}


list.addEventListener("click", function (e) {
    if (e.target.tagName === "LI") {
        e.target.classList.toggle("checked");
    }
    else if (e.target.tagName === 'SPAN') {
        e.target.parentElement.remove()
    }
}, false)

inputBox.addEventListener("keydown", (event) => {
    if (event.key == 'Enter') {
        AddTask();

    }
})

function saveData() {
    localStorage.setItem("data", list.innerHTML)
}

function showTask() {
    list.innerHTML = localStorage.getItem("data")
}
showTask();