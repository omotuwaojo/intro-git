// what is Javascript DOM?
// The JavaScript DOM (Document Object Model) is a programming interface that allows developers to interact with and manipulate the structure, style, and content of web documents. It represents the document as a tree of objects, where each object corresponds to a part of the document, such as elements, attributes, and text.

// example of accessing and manipulating DOM elements
// Accessing an element by its ID
let heading = document.getElementById("myHeading");
heading.textContent = "Hello, World!"; // Changing the text content of the heading

//innerHTML property to change the content of an element
let contentDiv = document.getElementById("myElement");
contentDiv.innerHTML = `<h1>This is a new heading added to the content div.</h1>
<p>This is a new paragraph added to the content div.</p>`; 
// Changing the inner HTML of the content div

// Accessing elements by their class name
let paragraphs = document.getElementsByClassName("myParagraph");
paragraphs[0].textContent = "This is a new paragraph."; // Changing the text content of the first paragraph

// Accessing elements by their tag name
let listItems = document.getElementsByTagName("li");
listItems[1].textContent = "Updated list item."; // Changing the text content of the second list item

// Creating a new element and appending it to the DOM
let newDiv = document.createElement("div");
newDiv.textContent = "This is a new div element.";
document.body.appendChild(newDiv); // Appending the new div to the body of the document

// querySelector and querySelectorAll

// Accessing an element using querySelector
let firstParagraph = document.querySelector(".myParagraph");
firstParagraph.style.color = "blue"; // Changing the text color of the first paragraph

// changing attributes of an element using querySelector
let image = document.querySelector("#myImage");
image.src = "new-image.jpg";
image.alt = "New Image"; // Changing the source and alt attributes of the image

image.setAttribute("width", "300"); // Setting the width attribute of the image
image.setAttribute("height", "200"); // Setting the height attribute of the image
image.removeAttribute("alt"); // Removing the alt attribute of the image
image.setAttribute("alt", "Updated Image"); // Setting a new alt attribute for the image
image.setAttribute("src", "updated-image.jpg"); // Updating the source attribute of the image


// Accessing multiple elements using querySelectorAll
let allParagraphs = document.querySelectorAll(".myParagraph");
allParagraphs[0].style.color = "red"; // Changing the text color of the first paragraph
allParagraphs[1].style.color = "green"; // Changing the text color of the second paragraph

// Adding an event listener to an element
let button = document.getElementById("myButton");
button.addEventListener("click", () => {
    alert("Button clicked!");
});

// Removing an element from the DOM
let elementToRemove = document.getElementById("removeMe");
elementToRemove.parentNode.removeChild(elementToRemove); // Removing the element from the DOM


// Add an element to the DOM using the ClassList
// Adding a class to an element
let myElement = document.getElementById("myElement");
myElement.classList.add("newClass"); // Adding a new class to the element

// Removing a class from an element
myElement.classList.remove("oldClass"); // Removing an existing class from the element

// Toggling a class on an element
myElement.classList.toggle("activeClass"); // Toggling the presence of a class on the element

// contains method to check if an element has a specific class
if (myElement.classList.contains("newClass")) {
    console.log("The element has the class 'newClass'.");
}

// changing styles directly using the style property
// Changing the background color of an element
myElement.style.backgroundColor = "lightblue"; 

// Setting the background color of the element

let heading2 = document.querySelectorAll("h1")[1];
heading2.style.color = "brown"; // Changing the text color of the second h1 element
heading2.style.fontSize = "24px"; // Changing the font size of the second h1 element
heading2.style.textAlign = "center"; // Changing the text alignment of the second h1 element


<<<<<<< HEAD
// Tasks creating example of DOM manipulation
=======
// Tasks creating examples of DOM manipulation
>>>>>>> 94412e8cf1ba866076409be3282b241fd1f70f42

const taskInput = document.querySelector("#taskInput");
const addButton = document.querySelector("#addTask");
const taskList = document.querySelector("#taskList");

addButton.addEventListener("click", () => {
<<<<<<< HEAD
    
    const task = taskInput.value.trim();

    if (task === "") {
        alert("please enter a task.");
=======

    const task = taskInput.value.trim();

    if (task === "") {
        alert("Please enter a task.");
>>>>>>> 94412e8cf1ba866076409be3282b241fd1f70f42
        return;
    }

    const listItem = document.createElement("li");

    listItem.textContent = task;

    taskList.appendChild(listItem);

<<<<<<< HEAD
    taskInput.value = ""; // Clear the input field after adding the task
});
=======
    taskInput.value = "";
});

// type of event listeners
// 1. click
// 2. mouseover
// 3. mouseout
// 4. keydown
// 5. keyup
// 6. submit
// 7. change
// input
// 9. focus

// click event listener example
const clickButton = document.querySelector("#clickButton");
clickButton.addEventListener("click", () => {
    console.log("Button clicked!");
});

// mouseover event listener example
const hoverElement = document.querySelector("#hoverElement");
hoverElement.addEventListener("mouseover", () => {
    hoverElement.style.backgroundColor = "yellow"; // Changing background color on mouseover
    console.log("Mouse is over the element!");
});


// mouseout event listener example
hoverElement.addEventListener("mouseout", () => {
    hoverElement.style.backgroundColor = ""; // Resetting background color on mouseout
    console.log("Mouse is out of the element!");
});

// keydown event listener example
const inputField = document.querySelector("#inputField");
inputField.addEventListener("keydown", (event) => {
    console.log(`Key pressed: ${event.key}`); // Logging the key pressed
});

// keyup event listener example
const inputField2 = document.querySelector("#inputField2");
inputField2.addEventListener("keyup", (event) => {
    console.log(`Key released: ${event.key}`); // Logging the key released
});

// submit event listener example
const form = document.querySelector("#myForm");
form.addEventListener("submit", (event) => {
    // event.preventDefault(); // Preventing the default form submission behavior
    console.log("Form submitted!");
});

// blur event listener example
const inputField3 = document.querySelector("#inputField3");
inputField3.addEventListener("blur", () => {
   
    alert("Input field lost focus!"); // Alerting when the input field loses focus
}); 

>>>>>>> 94412e8cf1ba866076409be3282b241fd1f70f42
