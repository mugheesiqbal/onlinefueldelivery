const signupForm=document.querySelector("#signupForm");
if(signupForm){
    signupForm.addEventListener("submit",(e)=>{
        e.preventDefault();

    let name=document.querySelector("#name").value;
    let email=document.querySelector("#email").value;
    let password=document.querySelector("#password").value;

    let users=JSON.parse(localStorage.getItem("users")) || [];
    

    if(users.find((u)=> u.email===email)){
       alert("user already registerd!")
       return;
    }
    users.push({name,email,password});
    localStorage.getItem("users",JSON.stringify(users));
    
    alert("Signup Sucessful! please login now")
      window.location.href="login.html";
    })
}

const loginForm=document.querySelector("#loginForm");
if(loginForm){
    loginForm.addEventListener("submit",(e)=>{
        e.preventDefault();

    let loginEmail=document.querySelector("#loginemail").value;
    let loginPassword=document.querySelector("#loginpassword").value;

    let users=JSON.parse(localStorage.getItem("users")) || [];
    

    let validUser=users.find((u)=>u.email===email&&u.password===password);
    if(!validUser){
        alert("Invalid email and password");
    }
    
    localStorage.setItem("curentusers",JSON.stringify(validUser));
    
    alert("login Sucessful! please")
      window.location.href="order.html";
    })
}

let checkLogin=()=>{
    const user=JSON.parse(localStorage.getItem("curentuser"));
    if(!user){
        alert("Please login to continue");
        window.location.href="login.html"
    }
}

let logout=()=>{
    localStorage.removeItem("curentuser");
    alert("logout Sucessfully");
    window.location.href="login.html"
}
document.getElementById("username").textContent = user.name;
 const user = JSON.parse(localStorage.getItem("currentUser"));
  if (!user) {
    alert("Please log in first!");
    window.location.href = "login.html";
  }