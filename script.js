/*
=========================================
Personal Weight Tracker
script.js
=========================================
*/
// Temporary local storage
// Later this will connect to Google Sheets
/* let records = JSON.parse(
    localStorage.getItem("weightRecords")
) || []; */
const API_URL = "https://script.google.com/macros/s/AKfycbysIgEgDj2-w17iN1o5OKWEpY-d3szCHqvG7WtGZRpDJQCbjHfgnOeCb6vTbijuOjpLzA/exec";
let records = [];
/*
=========================================
Load Today's Date
=========================================
*/
window.onload = function () {
    const today = new Date();
    const formattedDate =
        today.toISOString()
        .split("T")[0];
    document.getElementById("date").value =
        formattedDate;
    loadDetails();
};
/*
=========================================
Save Data
=========================================
*/
function saveData() {
    const date =
        document.getElementById("date").value;
    const weight =
        Number(
            document.getElementById("weight").value
        );
    const calories =
        Number(
            document.getElementById("calories").value
        );
    if (!weight || !calories) {
        alert(
            "Please enter weight and calories"
        );
        return;
    }
    let reduced = "-";
    if (records.length > 0) {
        const previousWeight =
            Number(
                records[records.length - 1].weight
            );
        const difference =
            previousWeight - weight;
        if (difference > 0) {
            reduced =
                difference.toFixed(1)
                + " kg";
        }
        else if (difference < 0) {
            reduced =
                "Gained "
                +
                Math.abs(difference)
                .toFixed(1)
                +
                " kg";
        }
        else {
            reduced =
                "No change";
        }
    }
    const data = {
        date: date,
        weight: weight,
        calories: calories,
        reduced: reduced
    };
    records.push(data);
   /*  localStorage.setItem(
        "weightRecords",
        JSON.stringify(records)
    ); */
	fetch(API_URL, {
    method: "POST",
    body: JSON.stringify(data)
})
.then(response => response.json())
.then(result => {
    alert("Data saved successfully");
    loadDetails();
})
.catch(error => {
    console.error(error);
    alert("Error saving data");
});
    alert(
        "Data saved successfully"
    );
    document.getElementById("weight").value = "";
    document.getElementById("calories").value = "";
    loadDetails();
}
/*
=========================================
Show Details
=========================================
*/
/* function loadDetails() {
    const table =
        document.getElementById(
            "detailsTable"
        );
    table.innerHTML = "";
    records.forEach(record => {
        const row =
            document.createElement("tr");
        row.innerHTML = `
            <td>
                ${record.date}
            </td>
            <td>
                ${record.weight} kg
            </td>
            <td>
                ${record.calories}
            </td>
            <td>
                ${record.reduced}
            </td>
        `;
        table.appendChild(row);
    });
} */
function loadDetails() {
    fetch(API_URL)
    .then(response => response.json())
    .then(data => {
        records = data;
        const table =
            document.getElementById(
                "detailsTable"
            );
        table.innerHTML = "";
        records.forEach(record => {
            const row =
                document.createElement("tr");
            row.innerHTML = `
                <td>${record.date}</td>
                <td>${record.weight} kg</td>
                <td>${record.calories}</td>
                <td>${record.reduced}</td>
            `;
            table.appendChild(row);
        });
    })
    .catch(error => {
        console.error(error);
    });
}