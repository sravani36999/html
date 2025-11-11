
// console.log("This is a script")
// const heading = document.getElementById("heading");
// // const queryh2 = document.querySelector("h2");
// const queryClass = document.querySelector(".classHeading");
// const queryAllH2 = document.querySelectorAll("h2")

//const tagheading = document.getElementsByTagName("h2");
//const classHeading = document.getElementsByClassName("classHeading");
// console.log(heading)
// console.log(tagheading)
// console.log(queryh2)
// console.log(queryClass)
// console.log(queryAllH2)
// heading.style.color = "red"
// tagheading[0].style.color = "blue"
// tagheading[1].style.color = "black"
// classHeading[0].style.color = "Green"
// classHeading[1].style.color = "violet"
// queryh2.style.color = "red"
// queryClass.style.color = "red"
// queryAllH2.forEach((h2) => {
//     h2.style.color = "red"
// })

// const data = document.querySelector("h1");
// data.textContent = "This is a JS written text"
// data.innerHTML = "<p> This is in an inner html content<p>"


// const main = document.getElementById("main");
// const newDiv = document.createElement("div")
// newDiv.innerHTML = "<h1>This is an new division</h1>"
// newDiv.setAttribute("class", "newDiv")
// main.appendChild(newDiv)

// const img = document.getElementById("img");
// const newImg = document.createElement("img");

// newImg.setAttribute("src", "https://media.istockphoto.com/id/1432956286/photo/aerial-view-of-beautiful-orange-trees-on-the-hill-and-mountains-in-low-clouds-at-sunrise-in.jpg?s=2048x2048&w=is&k=20&c=H4dDw0Tg4ge5Mkmdj-38xUlQ8g3dQFujAMwHBCe0oBk=")
// img.appendChild(newImg)


// const card = document.getElementById("card");
// const newCard = document.createElement("div");
// newCard.setAttribute("class","card1")

// newCard.innerHTML =`<img src="../images/backgroundimage.webp">
//         <h1>Card 1</h1>
//         <p> This is Card 1</p>`

// card.appendChild(newCard)

// const submit = document.getElementById("submit");
// const sampleDiv = document.getElementById("sampleDiv");

// submit.addEventListener("click",()=> {
//         //alert("form submitted")
//         sampleDiv.innerHTML = "<P> This is added after clicking the button</p>"
// })

// const lightMode = document.getElementById("lightMode");
// const darkMode = document.getElementById("darkMode");

// lightMode.addEventListener("click",()=>{
//         document.body.style.backgroundColor = "white"
//         document.body.style.color = "black"
// })

// darkMode.addEventListener("mouseover",()=>{
//         document.body.style.backgroundColor = "black"
//         document.body.style.color = "white"
// })

// const formSample = document.getElementById("formSample");
// const output = document.getElementById("output");

// formSample.addEventListener("submit", (e) => {
//         const username = document.getElementById("username").value;
//         const email = document.getElementById("email").value;
//         const age = document.getElementById("age").value;
//         const password = document.getElementById("password").value;
//         e.preventDefault()
//         console.log(username)
//         output.innerHTML =
//                 `    <table border = 1>
//         <tr>
//             <th>
//                 user
//             </th>
//                 <th>
//                 email
//             </th>
//                 <th>
//                 age
//             </th>
//                         <th>
//                 password
//             </th>
//         </tr>
//         <tr>
//             <td>${username}</td>
//             <td>${email}</td>
//             <td>${age}</td>
//             <td>${password}</td>
//         </tr>
//     </table>`
// })

// const inputVal = document.getElementById("inputVal");
// const passwordHint = document.getElementById("passwordHint");

// inputVal.addEventListener("input",()=>{
//     const pass = document.getElementById("inputVal").value;
//     console.log(inputVal)
//     if(pass.length < 8){
//         passwordHint.textContent = "its too short!(Need 8 charecters)"
//         //console.log("password is lessthan 8 charecters")
//         passwordHint.style.color = "red";
//     }
//     else if (!/[A-Z]/.test(pass)) {
//         passwordHint.textContent = "Add a CAPITAL letter!";
//         passwordHint.style.color = "orange";

//     }
//     else {
//         passwordHint.textContent = "Perfect";
//         passwordHint.style.color = "green";
//     }

// })

const FetchData = async () => {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts")
        const data = await response.json()
        console.log(data)
        const userData = document.getElementById("userData")
        userData.innerHTML = '';

        data.forEach((data) => {
            const division = document.createElement("div");
            division.classList.add("userCard");

            division.innerHTML = `
        <h3>${data.id}<h3>
        <p>${data.title}<p>`

        userData.appendChild(division)
        });
    }
    catch(error) {
        console.error("Fetching unsuccessful",error)
    }
}

document.getElementById("fetchBtn").addEventListener("click",FetchData)

//        data.forEach(element => {
        
//        }); userData.
//     }catch(error){
//         console.error("Fetching unsuccessful",error)
//     }
// }
// document.getElementById("fetchBtn").addEventListener("click",FetchData)