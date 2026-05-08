function showMessage() {

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    if(name === "" || email === "" || message === "") {

        alert("Please fill all fields.");

        return false;
    }

    else {

        alert("Message sent successfully!");

        return true;
    }
}