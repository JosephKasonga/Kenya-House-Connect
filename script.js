function toggleModal(modalId, button) {

    const modal = document.getElementById(`modal-${modalId}`);

    if (!modal) return;

    // Close all modals
    document.querySelectorAll(".modal").forEach(m => {
        m.style.display = "none";
    });

    // Reset all buttons
    document.querySelectorAll(".card-button").forEach(btn => {
        btn.textContent = "More Details...";
    });

    if (button.dataset.open === "true") {

        modal.style.display = "none";
        button.dataset.open = "false";
        button.textContent = "More Details...";

    } else {

        modal.style.display = "flex";
        button.dataset.open = "true";
        button.textContent = "Show Less...";
    }
}

function closeModal(modalId) {

    const modal = document.getElementById(`modal-${modalId}`);

    if (!modal) return;

    modal.style.display = "none";

    document.querySelectorAll(".card-button").forEach(btn => {

        btn.dataset.open = "false";
        btn.textContent = "More Details...";

    });

}

// Close modal when clicking outside it
window.onclick = function(event){

    document.querySelectorAll(".modal").forEach(modal=>{

        if(event.target===modal){

            modal.style.display="none";

            document.querySelectorAll(".card-button").forEach(btn=>{

                btn.dataset.open="false";
                btn.textContent="More Details...";

            });

        }

    });

}

const menuToggle=document.getElementById("menuToggle");

const nav=document.getElementById("navMenu");

menuToggle.addEventListener("click",()=>{

nav.classList.toggle("active");

});
