function validateLoginForm() {
    let username = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value.trim();
    let reMe = document.getElementById("re_me");
    const passwordPattern = /^[a-zA-Z].*#$/;
    let error = false;

    // 1. Validate Username
    if (username === "") {
        document.getElementById("username_error").innerText = "Please enter username";
        error = true;
    } else if (username.length < 4) {
        document.getElementById("username_error").innerText = "Must be at least 4 characters";
        error = true;
    }

    // 2. Validate Password
    if (password === "") {
        document.getElementById("password_error").innerText = "Please enter password";
        error = true;
    } else if (!passwordPattern.test(password)) {
        document.getElementById("password_error").innerText = "Invalid password (must start with a letter and end with #)";
        error = true;
    }

    // Stop submission if username or password failed
    if (error) {
        return false;
    }

    // 3. Validate Remember Me Checkbox
    if (!reMe.checked) {
        alert("You must check Remember me checkbox");
        return false;
    }

    return true;
}

function clearErrorMessage(field) {
    if (field === "username") {
        document.getElementById("username_error").innerText = "";
    }
    if (field === "password") {
        document.getElementById("password_error").innerText = "";
    }
    if (field === "email") {
        document.getElementById("email_error").innerText = "";
}


function validateRegForm() {
    let phone = document.getElementById("phone").value.trim();
    // Removed extra space before $ and added .test()
    const phonePattern = /^[0-9]{10}$/; 

    if (!phonePattern.test(phone)) {
        document.getElementById("phone_error").innerText = "Invalid phone number";
        return false;
    }
    const emailPattern = /^[0-9]{10}$/; 

    if (!emailPattern.test(email)) {
        document.getElementById("email_error").innerText = "Invalid email";
       
    }
    return false;
}
}