function addStudent() {

    let name = document.getElementById("name").value;
    let course = document.getElementById("course").value;

    if(name === "" || course === "") {
        alert("Please fill all fields");
        return;
    }

    let li = document.createElement("li");

    li.innerHTML = `
        ${name} - ${course}
        <button onclick="this.parentElement.remove()">Delete</button>
    `;

    document.getElementById("studentList").appendChild(li);

    document.getElementById("name").value = "";
    document.getElementById("course").value = "";
}