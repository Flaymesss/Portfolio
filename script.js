// Menu styling

const openMenu = document.querySelector("#menu-open");
const closeMenu = document.querySelector("#menu-close");
const navItems = document.querySelectorAll(".nav-menu .nav-item");

openMenu.addEventListener("click", () => {
    document.body.classList.toggle("show-menu");
});

closeMenu.addEventListener("click", () => openMenu.click());

navItems.forEach(item => {
    item.addEventListener("click", () => openMenu.click());
});

const observer = new IntersectionObserver((entries)=> {
    entries.forEach((entry)=>{
        if(entry.isIntersecting){
            console.log(entry.target)
            entry.target.classList.add("show")
        }else {
            entry.target.classList.remove("show")
        }
    })
}, {})

// Scroll styling

const scrollElements = document.querySelectorAll(".block-scroll")
scrollElements.forEach(el => observer.observe(el))

const scrollLeftElements = document.querySelectorAll(".block-scroll-left")
scrollLeftElements.forEach(el => observer.observe(el))

const scrollRightElements = document.querySelectorAll(".block-scroll-right")
scrollRightElements.forEach(el => observer.observe(el))

// Send message styling

let successTimeout;
let errorTimeout;

function sendMail(event) {
    event.preventDefault(); // щоб не перезавантажувалась сторінка

    let nameInput = document.getElementById("name");
    let emailInput = document.getElementById("email");
    let messageInput = document.getElementById("message");

    let name = nameInput.value.trim();
    let email = emailInput.value.trim();
    let message = messageInput.value.trim();

    // прибираємо попередні стани
    document.body.classList.remove("error", "success");
    clearTimeout(successTimeout);
    clearTimeout(errorTimeout);

    // простий check для email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // базова перевірка email
    const gmailPattern = /@gmail\.com$/; // перевірка на @gmail.com

    if (name === "" || email === "" || message === "") {
        document.body.classList.add("error");
        errorTimeout = setTimeout(() => document.body.classList.remove("error"), 5000);
        return;
    }

    if (!emailPattern.test(email) || !gmailPattern.test(email)) {
        document.body.classList.add("error");
        errorTimeout = setTimeout(() => document.body.classList.remove("error"), 5000);
        return; // не відправляємо
    }

    let parms = { name, email, message };

    emailjs.send("service_yw00o5k", "template_hvx2z13", parms)
        .then(() => {
            document.body.classList.add("success");

            // очищаємо поля після успішної відправки
            nameInput.value = "";
            emailInput.value = "";
            messageInput.value = "";

            successTimeout = setTimeout(() => document.body.classList.remove("success"), 5000);
        })
        .catch(() => {
            document.body.classList.add("error");
            errorTimeout = setTimeout(() => document.body.classList.remove("error"), 5000);
        });
}