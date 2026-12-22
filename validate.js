function validateLoginForm(){

    let error = false;
    let username = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value.trim();

    const pattern = /^[a-zA-Z].*#$/;
    if (pattern.test(password)){
        document.getElementById("password_error").innerText = "Valid password";
    }
    else{
        document.getElementById("password_error").innerText = "Invalid password";
    }

/*
    let reMe = document.getElementById("re_me");
    let error = false;

    if(!reMe.checked){
        alert("You must check Remember me checkbox");
        return false;
    }

    if(username.length < 4){

    }
*/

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

function validateRegForm(){
    let error = false;
    let phone = document.getElementById("phone").value.trim();

    const phonePattern = /^[0-9]{10} $/;
    if (!phonePattern(phone)){
        document.getElementById("phone_error").innerText = "Invalid phone number";
    }

    if(phone == ""){
        document.getElementById("phone_error").innerText = "Please enter phone number";
        error = true;
    }
    }
    if (error) {
        return false;
    }
    return true;
}