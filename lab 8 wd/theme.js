/* ==========================================================================
   FutureTech Solutions - Custom JavaScript (Bootstrap 4 Compatible)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Paparan Modal Servis secara Dinamik
    const serviceButtons = document.querySelectorAll(".view-service-btn");
    const modalTitle = document.getElementById("serviceModalLabel");
    const modalBody = document.getElementById("serviceModalBody");
    const modalQuoteBtn = document.getElementById("modalQuoteBtn");
    const serviceSelect = document.getElementById("serviceSelect");
    let selectedServiceName = "";

    serviceButtons.forEach(button => {
        button.addEventListener("click", () => {
            selectedServiceName = button.getAttribute("data-title");
            const desc = button.getAttribute("data-desc");
            modalTitle.textContent = selectedServiceName;
            modalBody.textContent = desc;
        });
    });

    // Pilih servis secara automatik dalam borang Contact apabila klik "Request This Service"
    modalQuoteBtn.addEventListener("click", () => {
        // Tutup modal menggunakan jQuery (Bootstrap 4)
        $('#serviceModal').modal('hide');

        for (let option of serviceSelect.options) {
            if (selectedServiceName.includes(option.value) && option.value !== "") {
                serviceSelect.value = option.value;
                break;
            }
        }
    });

    // 2. Pengesahan Borang (Form Validation) & Notifikasi Hantar
    const contactForm = document.getElementById("contactForm");
    const successAlert = document.getElementById("formSuccessAlert");

    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();
        event.stopPropagation();

        if (contactForm.checkValidity()) {
            successAlert.classList.remove("d-none");
            contactForm.reset();
            contactForm.classList.remove("was-validated");

            setTimeout(() => {
                successAlert.classList.add("d-none");
            }, 6000);
        } else {
            contactForm.classList.add("was-validated");
        }
    });

    // 3. Tutup Menu Navbar Mobile secara Automatik selepas Klik Pautan
    const navLinks = document.querySelectorAll(".navbar-nav .nav-link, .navbar-nav .btn");
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            $('.navbar-collapse').collapse('hide');
        });
    });
});