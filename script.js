
function viewProjects() {

    document.getElementById("projects").scrollIntoView({
        behavior: "smooth"
    });

}


// Initialize EmailJS
if (window.emailjs) emailjs.init({
    publicKey: "yiQrFcdxaAJKnLUUy"
});


// Contact Form
document.addEventListener("DOMContentLoaded", function() {

    const form = document.getElementById("contactForm");
    const formMessage = document.getElementById("formMessage");

    form.addEventListener("submit", function(event) {

        event.preventDefault();

        if (typeof emailjs === "undefined") {
            formMessage.textContent = "The form is offline. Please use the email link above.";
            return;
        }

        formMessage.textContent = "Sending message...";

        emailjs.sendForm(
            "service_y5422zs",
            "template_mu50qk8",
            form
        )
        .then(function(response) {

            formMessage.textContent = "Message sent successfully!";
            form.reset();

        })
        .catch(function(error) {

            console.log("EmailJS Error:", error);

            formMessage.textContent =
                "Could not send. Please use the email link above.";

        });

    });

});




const menu = document.getElementById("menu");
const navigation = document.getElementById("navigation");
menu.hidden = false;
document.body.classList.add("enhanced");
function toggleMenu(open) {
    navigation.classList.toggle("open", open);
    menu.setAttribute("aria-expanded", String(open));
    menu.textContent = open ? "Close" : "Menu";
}
menu.onclick = () => toggleMenu(!navigation.classList.contains("open"));
navigation.onclick = () => toggleMenu(false);
document.addEventListener("keydown", e => {
    if (e.key === "Escape" && navigation.classList.contains("open")) {
        toggleMenu(false);
        menu.focus();
    }
});
