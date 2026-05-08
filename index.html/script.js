document.addEventListener("DOMContentLoaded", function() {

    /* ================= CONTACT BUTTON ================= */

    function contactNow() {
        window.open("https://wa.me/923317777244?text=I want to know more about Climax Water Tanks", "_blank");
    }

    // Make function global so button can access it
    window.contactNow = contactNow;

});

    // ---------- Hamburger ----------
    const hamburger = document.getElementById("hamburger");
    const sidebar = document.getElementById("sidebar");
    hamburger.addEventListener("click", e => {
        sidebar.classList.toggle("active");
        e.stopPropagation();
    });
    document.addEventListener("click", e => {
        if(sidebar.classList.contains("active") && 
           !sidebar.contains(e.target) && 
           !hamburger.contains(e.target)){
            sidebar.classList.remove("active");
        }
    });
    // --------------------------------------


