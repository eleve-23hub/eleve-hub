document.addEventListener("DOMContentLoaded", () => {

    // ==============================
    // ELEMENTS
    // ==============================

    const form = document.getElementById("applicationForm");
    const successMessage = document.getElementById("successMessage");
    const applicationId = document.getElementById("applicationId");
    const newApplication = document.getElementById("newApplication");
    const year = document.getElementById("year");

    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");
    const backTop = document.getElementById("backTop");


    // ==============================
    // CURRENT YEAR
    // ==============================

    if (year) {
        year.textContent = new Date().getFullYear();
    }


    // ==============================
    // MOBILE MENU
    // ==============================

    if (menuToggle && navMenu) {

        menuToggle.addEventListener("click", () => {

            navMenu.classList.toggle("open");

            const isOpen = navMenu.classList.contains("open");

            menuToggle.setAttribute(
                "aria-expanded",
                isOpen
            );

            menuToggle.innerHTML = isOpen
                ? '<i class="bi bi-x-lg"></i>'
                : '<i class="bi bi-list"></i>';

        });


        // Close menu after clicking a link

        navMenu.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                navMenu.classList.remove("open");

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

                menuToggle.innerHTML =
                    '<i class="bi bi-list"></i>';

            });

        });

    }


    // ==============================
    // APPLICATION FORM
    // ==============================

    if (form) {

        form.addEventListener("submit", async (event) => {

            event.preventDefault();


            const submitButton =
                form.querySelector(".submit-button");

            const submitText =
                submitButton.querySelector("span");


            // Prevent double submission

            submitButton.disabled = true;

            submitText.textContent =
                "Submitting...";


            // ==============================
            // COLLECT FORM DATA
            // ==============================

            const formData =
                new FormData(form);


            const data = {

                fullName:
                    formData.get("fullName"),

                whatsapp:
                    formData.get("whatsapp"),

                email:
                    formData.get("email"),

                dateOfBirth:
    formData.get("dob"),
                    

                gender:
                    formData.get("gender"),

                country:
                    formData.get("country"),

                institution:
                    formData.get("institution"),

                program:
                    formData.get("program"),

                hostel:
                    formData.get("hostel"),

                message:
                    formData.get("message")

            };


            // ==============================
            // APPLICATION ID
            // ==============================

            const randomNumber =
                Math.floor(
                    10000 + Math.random() * 90000
                );

            const generatedId =
                "EH-2026-" + randomNumber;


            // =================================================
            // IMPORTANT:
            // PUT YOUR GOOGLE APPS SCRIPT WEB APP URL HERE
            // =================================================

            const GOOGLE_SCRIPT_URL =
                "https://script.google.com/macros/s/AKfycbzJgy6pKb02jVsV0_J4wKgYg9CBaHQY2vCM6_7a3O3qSk3mHerzG71zAgo1y8-ul2S0/exec";


            try {

                // ==============================
                // SEND TO GOOGLE SHEETS
                // ==============================

                if (
                    GOOGLE_SCRIPT_URL !==
                    "PASTE_YOUR_GOOGLE_APPS_SCRIPT_URL_HERE"
                ) {

                    await fetch(
                        GOOGLE_SCRIPT_URL,
                        {
                            method: "POST",

                            mode: "no-cors",

                            headers: {
                                "Content-Type":
                                    "application/json"
                            },

                            body: JSON.stringify({

                                applicationId:
                                    generatedId,

                                ...data,

                                date:
                                    new Date().toISOString()

                            })

                        }
                    );

                }


                // ==============================
                // SHOW SUCCESS MESSAGE
                // ==============================

                applicationId.textContent =
                    generatedId;

                form.style.display = "none";

                successMessage.classList.add("show");


                // Scroll to success message

                successMessage.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });


            } catch (error) {

                console.error(
                    "Submission error:",
                    error
                );

                alert(
                    "Something went wrong. Please try again."
                );


                submitButton.disabled = false;

                submitText.textContent =
                    "Submit Application";

            }

        });

    }


    // ==============================
    // NEW APPLICATION
    // ==============================

    if (newApplication) {

        newApplication.addEventListener(
            "click",
            () => {

                form.reset();

                successMessage.classList.remove(
                    "show"
                );

                form.style.display = "block";


                const submitButton =
                    form.querySelector(".submit-button");

                const submitText =
                    submitButton.querySelector("span");

                submitButton.disabled = false;

                submitText.textContent =
                    "Submit Application";


                form.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }
        );

    }


    // ==============================
    // BACK TO TOP
    // ==============================

    if (backTop) {

        window.addEventListener("scroll", () => {

            if (window.scrollY > 500) {

                backTop.classList.add("show");

            } else {

                backTop.classList.remove("show");

            }

        });


        backTop.addEventListener("click", () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    // ==============================
    // ACTIVE NAVIGATION
    // ==============================

    const sections =
        document.querySelectorAll("section[id]");

    const navLinks =
        document.querySelectorAll(
            "#navMenu a:not(.nav-apply)"
        );


    window.addEventListener("scroll", () => {

        let current = "";

        sections.forEach(section => {

            const sectionTop =
                section.offsetTop - 150;

            const sectionHeight =
                section.offsetHeight;

            if (
                window.scrollY >= sectionTop &&
                window.scrollY <
                sectionTop + sectionHeight
            ) {

                current =
                    section.getAttribute("id");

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

});