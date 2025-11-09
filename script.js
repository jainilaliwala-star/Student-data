const nameInput = document.getElementById("name");
const ageInput = document.getElementById("age");
const courseInput = document.getElementById("course");
const addBtn = document.getElementById("addBtn");
const tableBody = document.querySelector("#studentTable tbody");
const count = document.getElementById("count");

window.addEventListener("load", showStudents);

addBtn.addEventListener("click", () => {
  const name = nameInput.value.trim();
  const age = ageInput.value.trim();
  const course = courseInput.value.trim();

  if (!name || !age || !course) {
    alert("All fields are required!");
    return;
  }

  const students = getStudents();
  students.push({ name, age, course });
  localStorage.setItem("students", JSON.stringify(students));

  nameInput.value = "";
  ageInput.value = "";
  courseInput.value = "";

  showStudents();
});

function showStudents() {
  const students = getStudents();
  tableBody.innerHTML = "";

  students.forEach((s, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${index + 1}</td>
      <td>${s.name}</td>
      <td>${s.age}</td>
      <td>${s.course}</td>
      <td class="actions">
        <button class="edit" onclick="editStudent(${index})">Edit</button>
        <button class="delete" onclick="deleteStudent(${index})">Delete</button>
      </td>
    `;
    tableBody.appendChild(row);
  });

  count.innerText = students.length;
}

function getStudents() {
  return JSON.parse(localStorage.getItem("students")) || [];
}

function editStudent(index) {
  const students = getStudents();
  const s = students[index];

  const newName = prompt("Edit Name:", s.name);
  const newAge = prompt("Edit Age:", s.age);
  const newCourse = prompt("Edit Course:", s.course);

  if (newName && newAge && newCourse) {
    students[index] = { name: newName, age: newAge, course: newCourse };
    localStorage.setItem("students", JSON.stringify(students));
    showStudents();
  }
}

function deleteStudent(index) {
  const students = getStudents();
  if (confirm("Are you sure you want to delete this student?")) {
    students.splice(index, 1);
    localStorage.setItem("students", JSON.stringify(students));
    showStudents();
  }
}