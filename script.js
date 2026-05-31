function calculate() {

    let attended = document.getElementById("attended").value;
    let total = document.getElementById("total").value;

    // check empty or invalid input
    if (attended === "" || total === "" || total == 0) {
        document.getElementById("result").innerHTML =
            "Please enter valid numbers";
        return;
    }

    let percentage = (attended / total) * 100;

    document.getElementById("result").innerHTML =
        "Attendance: " + percentage.toFixed(2) + "%";
}