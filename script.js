let submissions = [];

function addData(){

    let date = document.getElementById("date").value;
    let day = document.getElementById("day").value;
    let name = document.getElementById("name").value;

    if(date==="" || day==="" || name===""){
        alert("Please fill all fields");
        return;
    }

    submissions.push({
        date: date,
        day: day,
        name: name,
        status: "✅ Submitted"
    });

    updateTable();
    updateProgress();

    document.getElementById("name").value="";
}

function updateTable(){

    let table = document.getElementById("tableBody");

    table.innerHTML="";

    submissions.forEach(item=>{

        table.innerHTML += `
        <tr>
            <td>${item.date}</td>
            <td>${item.day}</td>
            <td>${item.name}</td>
            <td>${item.status}</td>
        </tr>
        `;

    });

}

function updateProgress(){

    let total = submissions.length;

    let progress = total * 10;

    if(progress > 100){
        progress = 100;
    }

    document.getElementById("progress").innerHTML =
    "Progress : " + progress + "%";
}
