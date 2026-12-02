// what is Javascript DOM?
// The JavaScript DOM (Document Object Model) is a programming interface that allows developers to interact with and manipulate the structure, style, and content of web documents. It represents the document as a tree of objects, where each object corresponds to a part of the document, such as elements, attributes, and text.

// example of accessing and manipulating DOM elements
// Accessing an element by its ID
let heading = document.getElementById("myHeading");
heading.textContent = "Hello, World!"; // Changing the text content of the heading

//innerHTML property to change the content of an element
let contentDiv = document.getElementById("myElement");
contentDiv.innerHTML = "<p>This is a new paragraph added to the content div.</p>"; // Changing the inner HTML of the content div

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
