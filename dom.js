document.getElementById("heading1").innerHTML = "DOM IS AWESOME";

function addRow() {
    let table = document.getElementById("table1");

    let newrow = table.insertRow();

    let cell1 = newrow.insertCell(0);
    let cell2 = newrow.insertCell(1);
    let cell3 = newrow.insertCell(2);
    let cell4 = newrow.insertCell(3);

    cell1.innerHTML = "3";
    cell2.innerHTML = "Vaishu";
    cell3.innerHTML = "CSM";
    cell4.innerHTML = "A";
}

addRow();

console.log(document);