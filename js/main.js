const formLogin = document.getElementById("login-form");
const userName = document.getElementById("uname");
const passWord = document.getElementById("pwd");
const modal = document.querySelector(".modal");
const messageModal = modal ? modal.querySelector("p"): null;

if (modal) {
  modal.style.display = "none";
}

const correctUname = "John Doe"
const correctPwd = "DragonMyBalls"

function showModal(message) {
  if (!modal) return

  if (messageModal && message ) {
    messageModal.textContent = message
  }
  modal.style.display = "block"
}

function dismissModal() {
  if (!modal) return
  modal.style.display = "none"

  if(userName) userName.focus()
  if(userName) userName.value = ""
  if(passWord) passWord.value = ""
}

function correctCredentials(username, password) {
  return username === correctUname && password === correctPwd
}

function loginValidation(events) {
  if (events) {
    events.preventDefault()
  }

  if(!userName || !passWord) return false

  const username = userName.value.trim()
  const password = passWord.value

  if (!username || !password) {
    showModal("Enter Password and Username.")
    return false
  }

  if (correctCredentials(username, password)) {
    if (modal) {
      modal.style.display = "none"
    }
    window.location.href = "index.html"
    return true
  }

  showModal("Incorrect username or password")
  return false
}

if (formLogin) {
  formLogin.addEventListener("submit", loginValidation)
}

let isNavBarOpen = false

function toggleNav() {
  const navSidebar = document.querySelector(".nav-sidebar")
  const navToggleBtn = document.querySelector(".btn-toggle-nav")

  if (!navSidebar) return 

  const nav = navSidebar.querySelector("ul")
  isNavBarOpen = !isNavBarOpen

  navSidebar.style.width = isNavBarOpen ? "240px" : "50px"

  if (nav) {
    nav.style.visibility = isNavBarOpen ? "visible" : "hidden"
    nav.style.overflow = isNavBarOpen ? "visible" : "hidden"
  }

  if (navToggleBtn) {
    navToggleBtn.style.transform = isNavBarOpen ? "rotate(90deg)" : "rotate(0deg)"
  }
}