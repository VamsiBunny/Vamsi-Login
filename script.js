
function login(event){
    // event.preventDefault();
    
    const userName=document.getElementById("username").value;
    const password=document.getElementById("password").value;

    if(userName && password){
        alert("Login Successful");

        window.location.href="https://in.pinterest.com/"
    }
    else{
        alert("Enter the details");
    }
}
