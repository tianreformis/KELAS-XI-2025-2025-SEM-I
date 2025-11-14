document.getElementById("Heading1").innerHTML = "Selamat Datang di DOM Javascript";

function changeText() {
    document.getElementById("Heading2").innerHTML = "Kristian Reformis";
}
function removeText() {
    document.getElementById("Heading2").innerHTML = "";
}


function changeName(){
    let name = document.getElementById("name").value;
    document.getElementById("result").innerHTML = name;
}
function removeName(){
    document.getElementById("name").value = "";
    document.getElementById("result").innerHTML = "";
}