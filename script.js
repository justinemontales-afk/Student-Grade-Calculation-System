const form = document.getElementById("gradeForm");
const subjectList = document.getElementById("subjectList");

// Add a new subject
document.getElementById("addSubject").addEventListener("click", function() {
    const row = document.createElement("div");
    row.className = "subject-row";

    const name = document.createElement("input");
    name.type = "text";
    name.className = "subject-name";
    name.placeholder = "Subject name";
    name.required = true;

    const grade = document.createElement("input");
    grade.type = "number";
    grade.className = "subject-grade";
    grade.placeholder = "Score";
    grade.min = 0;
    grade.max = 100;
    grade.step = "any";
    grade.required = true;

    const button = document.createElement("button");
    button.type = "button";
    button.className = "delete-btn";
    button.textContent = "X";
    button.addEventListener("click", function() {
        deleteSubject(button);
    });

    row.append(name, grade, button);
    subjectList.appendChild(row);
});

// Delete a subject
function deleteSubject(button) {
    button.closest(".subject-row").remove();
}

// Calculate average
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const studentName = document.getElementById("studentName").value.trim();
    const rows = document.querySelectorAll(".subject-row");

    if (!studentName) {
        alert("Please enter the student name.");
        return;
    }

    if (rows.length === 0) {
        alert("Please add at least one subject.");
        return;
    }

    let total = 0;

    for (const row of rows) {
        const name = row.querySelector(".subject-name").value.trim();
        const gradeInput = row.querySelector(".subject-grade");
        const grade = Number(gradeInput.value);

        if (!name || gradeInput.value.trim() === "" ||
            !Number.isFinite(grade) || grade < 0 || grade > 100) {
            alert("Please enter a subject and a valid grade from 0 to 100.");
            return;
        }

        total += grade;
    }

    const average = total / rows.length;
    const status = average >= 75 ? "PASS" : "FAIL";

    document.getElementById("displayName").textContent = studentName;
    document.getElementById("subjectCount").textContent = rows.length;
    document.getElementById("average").textContent = average.toFixed(2);

    const statusElement = document.getElementById("status");
    statusElement.textContent = status;
    statusElement.style.color = status === "PASS" ? "green" : "red";
});

// Clear all fields and results
form.addEventListener("reset", function() {
    setTimeout(function() {
        subjectList.innerHTML = "";

        document.getElementById("displayName").textContent = "---";
        document.getElementById("subjectCount").textContent = "0";
        document.getElementById("average").textContent = "---";

        const status = document.getElementById("status");
        status.textContent = "---";
        status.style.color = "";

        document.getElementById("addSubject").click();
    }, 0);
});