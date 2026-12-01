const email = document.getElementById('email');
const password = document.getElementById('password');
const loginBtn = document.getElementById('login-btn');

const userData = JSON.parse (localStorage.getItem('userData'));
//const userData = localStorage.getItem('userData');

console.log(userData.email);
console.log(JSON.parse(userData));

loginBtn.addEventListener('click', ()=>{
    if(email.value !== userData.email){
        alert('Email does not match our records.');
        return;
    }
})