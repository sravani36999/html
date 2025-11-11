const fetchData = async () => {
    const inputVal = document.getElementById("userId");
    const id = inputVal.value;
    const userData = document.getElementById("userData");

    userData.innerHTML = '';

    if (!id) {
        userData.innerHTML = `<p>Please Enter id</p>`
    }
    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
        if (!response.ok) {
            userData.innerHTML = `<P> user not found</p>`
        }

        const data = await response.json();
        data.forEach((data) => {
            const div = document.createElement("div");
            div.classList.add("userCard");

            userData.innerHTML =

                `<h3>${data.id}<h3>
                <p>${data.title}<p>`
            userData.appendChild(division)

        }}) catch (e) {
            console.error("Fetching unsuccessful", e);
        }
    }

    document.getElementById("fetchBtn").addEventListener("click", fetchData)