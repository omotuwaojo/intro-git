//Register a Student data using the form in the console
const studentForm = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");
// Add a student when the form is submitted
studentForm.addEventListener("submit", function (event) {
  event.preventDefault(); // Prevents the page from refreshing

    alert("Registration successful!");
    
  const student = {
    firstName: document.getElementById("firstName").value.trim(),
    lastName: document.getElementById("lastName").value.trim(),
    religion: document.getElementById("religion").value.trim(),
    gender: document.getElementById("gender").value,
    email: document.getElementById("email").value.trim(),
    phone: document.getElementById("phone").value.trim(),
    course: document.getElementById("course").value.trim(),
  };

  console.log(
    `Student registered successfully!\b\b` +
      `Name: ${student.firstName} ${student.lastName}\n` +
      `Religion: ${student.religion}\b` +
      `Gender: ${student.gender}\b` +
      `Email: ${student.email}\b` +
      `Phone: ${student.phone}\b` +
      `Course: ${student.course}`,
  );
  // Add the student to the list on the page
  const studentItem = document.createElement("li");
  studentItem.innerHTML = `
        ${student.firstName} ${student.lastName} — ${student.course}
        <button type="button" class="deleteButton">Delete</button>
    `;

  studentList.appendChild(studentItem);

  // Clear the form after adding the student
  studentForm.reset();
});

// Event delegation: handles clicks on Delete buttons in the list
studentList.addEventListener("click", function (event) {
  if (event.target.classList.contains("deleteButton")) {
    event.target.closest("li").remove();
    alert("Student deleted successfully!");
  }
});
