let registerForm = document.querySelector("#registerForm");

registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    let formData = new FormData();
    formData.append("username", usernameInput.value);
    formData.append("password", passwordInput.value);
    formData.append("file", uploadInput.files[0]);
    let res = await axios.post(
        "https://youtube-api-5wbg.onrender.com/register",
        formData,
    );
    if (res.status == 200) console.log(res);

    window.localStorage.setItem("token",res.data.tiken);
    window.localStorage.setItem("profileImg",res.data.data.profileImg);
    window.location = "index.html";
});
