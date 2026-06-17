function openInvitation() {

    document.getElementById("cover").style.display = "none";

    const music = document.getElementById("music");

    music.play().catch(err => {
        console.log("Audio gagal diputar", err);
    });
}

const targetDate = new Date("2026-06-26T09:00:00").getTime();

function updateCountdown() {

    const now = new Date().getTime();

    const distance = targetDate - now;

    if (distance <= 0) {

        document.getElementById("days").innerText = "00";
        document.getElementById("hours").innerText = "00";
        document.getElementById("minutes").innerText = "00";
        document.getElementById("seconds").innerText = "00";

        return;
    }

    document.getElementById("days").innerText =
        Math.floor(distance / (1000 * 60 * 60 * 24));

    document.getElementById("hours").innerText =
        Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

    document.getElementById("minutes").innerText =
        Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));

    document.getElementById("seconds").innerText =
        Math.floor((distance % (1000 * 60)) / 1000);
}

updateCountdown();

setInterval(updateCountdown, 1000);

const params = new URLSearchParams(window.location.search);

const guest = params.get("to");

if (guest) {

    const guestElement = document.getElementById("guest");

    if (guestElement) {
        guestElement.innerHTML =
            "Kepada Yth.<br><strong>" +
            decodeURIComponent(guest) +
            "</strong>";
    }
}

function copyRek() {

    navigator.clipboard.writeText("714-703-0477")
        .then(() => {
            alert("Nomor berhasil disalin");
        })
        .catch(() => {
            alert("Gagal menyalin nomor");
        });
}