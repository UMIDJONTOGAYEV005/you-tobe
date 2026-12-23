let navbarList = document.querySelector(".navbar-list");

let headerRight = document.querySelector(".header-right");
let token = window.localStorage.getItem("token");
let profileImg = window.localStorage.getItem("profileImg");

headerRight.innerHTML += `
<a id="list" href="${token ? "./admin.html" : "./register.html"}">
    <img class="avatar-img" src="${profileImg ? profileImg :"../img/avatar.jpg"}" alt="avatar-img" width="32px" height="32px">
</a>`;

async function renderUsers() {
    let users = await axios.get("https://youtube-api-5wbg.onrender.com/users");
    users = users.data.data;
    for (const user of users) {
        navbarList.innerHTML += `
        <li class="channel" data-id="${user.id}">
            <a href="#">
                <img src="${user.profileImg}" alt="channel-icon"
                    width="30px" height="30px">
                <span>${user.username}</span>
            </a>
    </li>`;
    }
}
renderUsers();
