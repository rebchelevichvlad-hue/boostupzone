// splash

window.addEventListener("load", () => {

setTimeout(()=>{

document.getElementById("splash").style.display="none"

},2000)

})


// open category

function openCategory(name){

const page=document.getElementById("page")

page.innerHTML=`

<div class="categoryHeader">

<button class="back" onclick="goHome()">⬅ Назад</button>

<h2>${name}</h2>

</div>

<button class="addBtn" onclick="addPost('${name}')">
➕ Додати пост
</button>

<div id="posts"></div>

`

}


// go home

function goHome(){

document.getElementById("page").innerHTML=`

<div class="welcome">

<h1>BoostUp Marketplace</h1>
<p>Вибери категорію зверху</p>

</div>

`

}


// add post

function addPost(category){

const container=document.getElementById("posts")

const post=document.createElement("div")

post.classList.add("post")

post.innerHTML=`

<h3>${category}</h3>

<p>Новий пост у категорії ${category}</p>

<button>❌ Видалити</button>

`

post.querySelector("button").onclick=()=>{

post.remove()

}

container.appendChild(post)

}


// account

function openAccount(){

alert("Тут буде сторінка акаунта")

}// auth

function openAuth(){

document.getElementById("authModal").style.display="flex"

}

function closeAuth(){

document.getElementById("authModal").style.display="none"

}

function register(){

let username=document.getElementById("username").value

let email=document.getElementById("email").value

let password=document.getElementById("password").value

if(username=="" || email=="" || password==""){

alert("Заповни всі поля")

return

}

alert("Акаунт створено: "+username)

closeAuth()

}