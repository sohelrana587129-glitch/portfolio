function showMenu() {
            document.getElementById("menu").style.display = "block";
        }

        function hideMenu() {
            document.getElementById("menu").style.display = "none";
           

        }
function showMenu() {

    let menu = document.getElementById("menu");

    if (menu.style.display == "block") {

        menu.style.display = "none";
       
         
        

    } else {

        menu.style.display = "block";
        
        
 
    }

}


let contactForm = document.getElementById("contact-form");

let formStatus = document.getElementById("form-status");


contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    formStatus.innerText = "Your message has been sent successfully!";

    contactForm.reset();

});