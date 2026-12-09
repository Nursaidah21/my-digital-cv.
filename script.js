// 1. DARK MODE DAN LIGHT MODE
const themeButton = document.getElementById("themeButton");

themeButton.addEventListener("click", function() {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        themeButton.textContent = "☾ Dark";
    } else {
        themeButton.textContent = "☀ Light";
    }

});


// 2. MENU NAVIGASI PADA HP
const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");

menuButton.addEventListener("click", function() {

    navLinks.classList.toggle("active");

});


// Menutup menu setelah salah satu menu diklik
document.querySelectorAll(".nav-links a").forEach(function(link) {

    link.addEventListener("click", function() {
        navLinks.classList.remove("active");
    });

});


// 3. TOMBOL KEMBALI KE ATAS
const topButton = document.getElementById("topButton");

window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {
        topButton.style.display = "block";
    } else {
        topButton.style.display = "none";
    }

});

topButton.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// 4. MEMPERBESAR FOTO SERTIFIKAT
const certificateImages =
    document.querySelectorAll(".certificate-img");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const closeLightbox = document.getElementById("closeLightbox");

certificateImages.forEach(function(image) {

    image.addEventListener("click", function() {

        lightbox.style.display = "flex";

        lightboxImage.src = image.src;

    });

});


// Menutup gambar sertifikat
closeLightbox.addEventListener("click", function() {

    lightbox.style.display = "none";

});


// Menutup gambar jika bagian luar diklik
lightbox.addEventListener("click", function(event) {

    if (event.target === lightbox) {
        lightbox.style.display = "none";
    }

});


// 5. ANIMASI SAAT HALAMAN DIGULIR
const sections = document.querySelectorAll(".section");

const observer = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {
    threshold: 0.1
});

sections.forEach(function(section) {

    section.classList.add("hidden");

    observer.observe(section);

});