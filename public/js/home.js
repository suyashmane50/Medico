let text =document.getElementById('search').value
let searchBtn=document.getElementById('searchBtn')
let subscribe_Btn=document.getElementById('subscribe_Btn')
function searchs(){
    if(text.trim()===""){
        alert("Enter Name of Medicine")
    }
    else{
        console.log(text)
    }
}
searchBtn.addEventListener('click',searchs)

function getEmail(event){
    event.preventDefault();
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let email=document.getElementById('email').value.trim()
    if (regex.test(email)) {
        console.log("Valid Email:", email);
    } else {
        alert("Please enter a valid email address.");
    }
}
subscribe_Btn.addEventListener('click',getEmail)