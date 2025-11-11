// const FetchData = async () => {
//     try {
//         const response = await fetch("https://dummyjson.com/products?limit=200");
//         const data = await response.json()
//         console.log(data)
//         const userData = document.getElementById("userData");
//         userData.innerHTML = ''

//         data.products.forEach((item) => {
//             const division = document.createElement("div");
//             division.classList.add("userCard");

//             division.innerHTML = `
//             <h3>${item.title}</h3>
//             <p>${item.id}</p>`

//             userData.appendChild(division)
//         })

//     }
//     catch (e) {
//         console.error("Fetching unsuccessful", e)
//     }
// }

// document.getElementById("fetchBtn").addEventListener("click", FetchData)



const FetchData = async () => {
  try {
    const response = await fetch("https://dummyjson.com/products?limit=200");
    const data = await response.json();
    console.log(data);

    const userData = document.getElementById("productData");
    userData.innerHTML = '';

    // The actual array is inside data.products
    data.products.forEach((item) => {
      const division = document.createElement("div");
      division.classList.add("productCard");

      division.innerHTML = `
        <div class = "image-container">
        <img src=${item.thumbnail} class = "image" alt="image">
        </div>
        <div class = "itemDeatils">
        <h3>${item.title}</h3>
        <p>Price: $${item.price}</p>
        <p>Discount : ${item.discountPercentage} %</p>
        <p>Rating: ${item.rating}</p>
        <p>Available: ${item.availabilityStatus}</p>
        </div>
      `;

      userData.appendChild(division);
    });
  } catch (e) {
    console.error("Fetching unsuccessful", e);
  }
};

document.getElementById("fetchBtn").addEventListener("click", FetchData);

