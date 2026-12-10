// Contact Button
function showContact() {
    let contact = document.getElementById("myContact");

    if (contact.style.display === "none") {
        contact.style.display = "block";
    } else {
        contact.style.display = "none";
    }
}


// Contact Form
document.getElementById("contactForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    alert("Thank You " + name + "!\nYour message has been submitted successfully.");

    document.getElementById("contactForm").reset();

});