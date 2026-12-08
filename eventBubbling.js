// Event Bubbling Example
// what is event bubbling? Event bubbling is a type of event propagation where the event starts from the deepest target element and then bubbles up to the parent elements in the DOM hierarchy. This means that when an event occurs on a child element, it will also trigger the same event on its parent elements unless explicitly stopped.

const parent = document.querySelector("#parent");
const child = document.querySelector("#child");

parent.addEventListener("click", () => {
    console.log("Parent clicked!");
});

child.addEventListener("click", (event) => {
    console.log("Child clicked!");
    event.stopPropagation();
    //  // Uncomment this line to stop the event from bubbling up to the parent
});

// event delegation example
const studentList = document.querySelector("#studentList");
studentList.addEventListener("click", (event) => {
    if (event.target.classList.contains("delete")) {
        const listItem = event.target.parentElement;
        console.log(`Delete button clicked for: ${listItem.textContent}`);
        event.target.parentElement.remove();
    }
});


