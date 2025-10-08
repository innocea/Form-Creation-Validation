document.addEventListener("DomContentLoaded",function() {

 const  form = document.getElementById('registrationForm');
 
 
 form.addEventListener('submit' , function(event){
    event.preventDefault();
 });

 const username = document.getElementById('username').value.trim();
 const email = document.getElementById('email').value.trim();
const password = document.getElementById('password').value.trim();

let Isvalid = true;
 let messages=[];
if (username.value.length < 3){
    Isvalid = false;
    messages.push("username must be  3 characters long");
}
if(!email,includes("@") || !email.includes("."))  {
    Isvalid = false;
    messages.push("please enter a valid email address");
}

if(password.length < 8){
    Isvalid = false;
    messages.push("password must not  be less than 8 ");
}



const feedbackDiv = document.getElementById('form-feedback');
 feedbackDiv.style.display = "block";
 if(Isvalid) {
 feedbackDiv.textcontent = "registration successful";
 feedbackDiv.style.color = "#28a745";

 }

if(!IsValid) {
    feedbackDiv.innerHTML  = messages.join("<br>")
    feedbackDiv.style.color ="#dc3545";
}

});