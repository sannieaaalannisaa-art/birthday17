// ===============================
// ELEMENT
// ===============================

const landing = document.getElementById("landing");
const main = document.getElementById("main");
const openBtn = document.getElementById("openBtn");
const typing = document.getElementById("typing");
const music = document.getElementById("bgMusic");

// ===============================
// PESAN TYPING
// ===============================

const text = `Happy Sweet Seventeen! 🤍

17 already? Happy Birthday yaa.

Semoga di umur yang baru ini kamu makin banyak ketawa, makin bahagia, dan semua hal baik pelan-pelan dateng ke kamu. Semoga semua yang lagi kamu usahain juga berjalan lancar.

Thank you for being one of the best parts of my life. Makasih karena selalu ada, selalu sabar, dan selalu bikin hari-hari aku jadi jauh lebih seru.

I know life won't always be easy, but I hope you'll always remember that you don't have to face everything alone. I'll always be here for you, okay?

Enjoy your special day, have lots of fun, make beautiful memories, and don't forget to smile because today is all about you.

Now, let's make your 17th birthday one to remember. 🤍

Happy 17th, my favorite person. 🤍`;

let index = 0;

function typeWriter() {
    if (index < text.length) {
        typing.innerHTML += text.charAt(index);
        index++;
        setTimeout(typeWriter, 40);
    }
}

// ===============================
// TOMBOL BUKA HADIAH
// ===============================

openBtn.addEventListener("click", () => {

    landing.style.opacity = "0";

    setTimeout(() => {

        landing.style.display = "none";

        main.classList.remove("hidden");

        typeWriter();

        if (music) {
            music.volume = 0.4;

            music.play().catch(() => {
                console.log("Browser memblokir autoplay audio.");
            });
        }

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }, 800);

});

// ===============================
// EFEK BINTANG
// ===============================

const stars = document.querySelectorAll(".star");

stars.forEach(star => {

    const random = (Math.random() * 2 + 1).toFixed(2);

    star.style.animationDuration = random + "s";

});

// ===============================
// HOVER FOTO
// ===============================

const photos = document.querySelectorAll(".photo");

photos.forEach(photo => {

    photo.addEventListener("mouseenter", () => {

        photo.style.transform = "scale(1.05) rotate(0deg)";

    });

    photo.addEventListener("mouseleave", () => {

        photo.style.transform = "";

    });

});

// ===============================
// TOMBOL HOVER
// ===============================

openBtn.addEventListener("mouseenter", () => {

    openBtn.style.transform = "scale(1.08)";

});

openBtn.addEventListener("mouseleave", () => {

    openBtn.style.transform = "scale(1)";

});