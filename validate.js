function validateLoginForm(){
    let error = false;
    let username = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value.trim();
  
    if(username == ""){
        document.getElementById("username_error").innerText = "Please enter username";
        error = true;
    }
    if(password == ""){
        document.getElementById("password_error").innerText = "Please enter password";
        error = true;
    }
    if (error) {
        return false;
    }
    return true;
}