// Api
// what is API? API stands for Application Programming Interface. It is a set of rules and protocols that allows different software applications to communicate with each other. APIs define the methods and data formats that applications can use to request and exchange information, enabling developers to integrate different services and functionalities into their own applications.

// example of API usage

// using fetch API to make a GET request to a public API
// fetch('https://jsonplaceholder.typicode.com/posts')
//     .then(response => response.json())
//     .then(data => console.log(data))
//     .catch(error => console.error('Error:', error));

// async/await example of API usage

const loadButton = document.querySelector('#loadUsers');
const usersList = document.querySelector('#usersList');



async function fetchUsers() {
    try {

        usersList.textContent = "Loading users...";

        const response = await fetch('https://jsonplaceholder.typicode.com/users');

        if (!response.ok){
            throw new Error("failled to fetch users");
        }

        const users = await response.json();

        usersList.innerHTML = "";

       users.forEach((user) => {
            const userCard = document.createElement('div');

            const heading = document.createElement('h3');
            heading.textContent = user.name;

            const email = document.createElement('p');
            email.textContent = user.email;

            userCard.appendChild(heading);
            userCard.appendChild(email);
            usersList.appendChild(userCard);
        });

        console.log(users);
    } catch (error) {
        usersList.textContent = "Failed to load users.";
        console.error('Error fetching users:', error);
    }
}

loadButton.addEventListener('click', fetchUsers);