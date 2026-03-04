
const form = document.getElementById("registrationForm");
const fullName = document.getElementById("fullName");
const dob = document.getElementById("dob");
const religion = document.getElementById("religion");
const message = document.getElementById("message");
const summary = document.getElementById("summary");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    message.innerHTML = "";
    summary.innerHTML = "";

    let isValid = true;

    
    if (fullName.value.trim() === "") {
        isValid = false;
    }
   
    if (dob.value === "") {
        isValid = false;
    }

    const genderSelected = document.querySelector('input[name="gender"]:checked');
    if (!genderSelected) {
        isValid = false;
    }

    if (religion.value === "") {
        isValid = false;
    }

    const infoChecked = document.querySelectorAll('input[name="info"]:checked');
    if (infoChecked.length === 0) {
        isValid = false;
    }

    if (!isValid) {
        message.style.color = "red";
        message.textContent = "Please complete all required fields!";
        return;
    }

    message.style.color = "green";
    message.textContent = "Registration Successful!";

    let infoList = "";
    infoChecked.forEach(function(item) {
        infoList += "• " + item.value + "<br>";
    });

    summary.innerHTML = `
        <div style="border:2px solid black; padding:10px; margin-top:10px; background-color:#f5f5f5;">
            <h3>=== REGISTRATION DATA ===</h3>
            Full Name: ${fullName.value} <br>
            Date of Birth: ${dob.value} <br>
            Gender: ${genderSelected.value} <br>
            Religion: ${religion.value} <br><br>
            Information Source: <br>
            ${infoList}
        </div>
    `;

    
    form.reset();

});