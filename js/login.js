const btn = document.querySelector("#loginForm");

let token = window.localStorage.getItem("token");
let profileImg = window.localStorage.getItem("profileImg");

btn.addEventListener("submit", async (e) => {
    e.preventDefault();
    let res = await axios.post("https://youtube-api-5wbg.onrender.com/login", {
        username: usernameInput.value,                                                                                     
        password: passwordInput.value,
    });
    if (res.status == 200) {
        window.localStorage.setItem("token", res.data.token);
        window.localStorage.setItem("profileImg", res.data.data.profileImg);
        window.location = "admin.html";
    }
});
