 let videoForm=document.querySelector("#videoForm")
 
 function logoutBtn() {
    window.localStorage.clear()
    window.location="login.html"
}

videoForm.addEventListener("submit",async(e)=>{
    e.preventDefault
    await axios.post("")
})