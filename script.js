/* =========================================
   MOBILE MENU
========================================= */

const menuBtn = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");

menuBtn.addEventListener("click", () => {

    sidebar.classList.toggle("open");

    const icon = menuBtn.querySelector("i");

    if (sidebar.classList.contains("open")) {

        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");

    } else {

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    }

});


/* =========================================
   CLOSE MOBILE MENU WHEN CLICKING LINK
========================================= */

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        sidebar.classList.remove("open");

        const icon = menuBtn.querySelector("i");

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    });

});


/* =========================================
   ACTIVE NAVIGATION
========================================= */

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop;

        if (
            window.scrollY >=
            sectionTop - window.innerHeight / 3
        ) {

            current = section.getAttribute("id");

        }

    });


    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            "#" + current
        ) {

            link.classList.add("active");

        }

    });

});


/* =========================================
   SCROLL REVEAL
========================================= */

const observer = new IntersectionObserver(

    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    },

    {
        threshold: 0.12
    }

);


sections.forEach(section => {

    observer.observe(section);

});


/* =========================================
   SKILL BAR ANIMATION
========================================= */

const skillSection = document.querySelector("#skills");

let skillsAnimated = false;

window.addEventListener("scroll", () => {

    if (!skillSection) return;

    const position =
        skillSection.getBoundingClientRect().top;

    if (
        position < window.innerHeight &&
        !skillsAnimated
    ) {

        skillsAnimated = true;

        document
            .querySelectorAll(".progress span")
            .forEach(bar => {

                const width = bar.style.width;

                bar.style.width = "0";

                setTimeout(() => {

                    bar.style.transition =
                        "width 1.5s ease";

                    bar.style.width = width;

                }, 200);

            });

    }

});


/* =========================================
   INITIAL HERO ANIMATION
========================================= */

window.addEventListener("load", () => {

    document
        .querySelector("#home")
        .classList.add("show");

});