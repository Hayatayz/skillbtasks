let students = [];

function addStudent() {
    const idInput = document.getElementById('studentID');
    const nameInput = document.getElementById('studentName');
    const gradeInput = document.getElementById('studentGrade');

    const idValue = parseInt(idInput.value);
    const nameValue = nameInput.value.trim();
    const gradeValue = parseFloat(gradeInput.value);

    // 1. Validation: Check if all fields are filled correctly
    if (isNaN(idValue) || nameValue === "" || isNaN(gradeValue)) {
        alert("Please fill in all fields (ID, Name, and Grade) correctly.");
        return;
    }

    // 2. Security Check: Make sure the ID is unique
    const idExists = students.some(s => s.id === idValue);
    if (idExists) {
        alert("This ID is already taken. Please use a unique ID.");
        return;
    }

    // 3. Create and push the object
    const newStudent = {
        id: idValue,
        name: nameValue,
        grade: gradeValue
    };

    students.push(newStudent);
    
    // 4. Clear the inputs so they show the placeholders again
    idInput.value = "";
    nameInput.value = "";
    gradeInput.value = "";

    displayStudents();
}

function displayStudents() {
    const tableBody = document.getElementById('studentTableBody');
    tableBody.innerHTML = ""; 

    students.forEach((student) => {
        const row = `
            <tr>
                <td>${student.id}</td>
                <td>${student.name}</td>
                <td>${student.grade}</td>
                <td>
                    <button class="btn-edit" onclick="updateGrade(${student.id})">Edit</button>
                    <button class="btn-delete" onclick="deleteStudent(${student.id})">Delete</button>
                </td>
            </tr>
        `;
        tableBody.innerHTML += row;
    });
}

// Logic for the stats buttons
function calculateAverage() {
    if (students.length === 0) return;
    const avg = students.reduce((sum, s) => sum + s.grade, 0) / students.length;
    document.getElementById('statsResult').innerText = `Class Average: ${avg.toFixed(2)}`;
}

function findTopStudent() {
    if (students.length === 0) return;
    const top = students.reduce((prev, curr) => (prev.grade > curr.grade) ? prev : curr);
    document.getElementById('statsResult').innerText = `Top Student: ${top.name} (${top.grade})`;
}

// Logic for actions
function deleteStudent(id) {
    students = students.filter(s => s.id !== id);
    displayStudents();
}

function updateGrade(id) {
    const newGrade = prompt("Update grade for student ID " + id + ":");
    if (newGrade !== null && !isNaN(parseFloat(newGrade))) {
        const student = students.find(s => s.id === id);
        if (student) {
            student.grade = parseFloat(newGrade);
            displayStudents();
        }
    }
}