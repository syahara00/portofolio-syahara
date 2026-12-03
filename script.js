// 1. Fitur Utama: Filter Karya Berdasarkan Kategori
const tombolFilter = document.querySelectorAll(".filter-btn");
const kartuProyek = document.querySelectorAll(".project-card");
const teksStatus = document.getElementById("status-filter");

tombolFilter.forEach((tombol) => {
  tombol.addEventListener("click", () => {
    tombolFilter.forEach((btn) => btn.classList.remove("active"));
    tombol.classList.add("active");

    const kategoriDipilih = tombol.getAttribute("data-kategori");
    let jumlahTampil = 0;

    kartuProyek.forEach((kartu) => {
      const kategoriKartu = kartu.getAttribute("data-kategori");

      if (kategoriDipilih === "semua" || kategoriDipilih === kategoriKartu) {
        kartu.classList.remove("hidden");
        // Ulangi animasi pop-in setiap kali filter dipilih
        kartu.style.animation = "none";
        kartu.offsetHeight;
        kartu.style.animation = "popIn 0.35s ease forwards";
        jumlahTampil++;
      } else {
        kartu.classList.add("hidden");
      }
    });

    if (kategoriDipilih === "semua") {
      teksStatus.textContent = `Menampilkan seluruh karya (${jumlahTampil} proyek).`;
    } else {
      const namaKategori =
        kategoriDipilih.charAt(0).toUpperCase() + kategoriDipilih.slice(1);
      teksStatus.textContent = `Menampilkan kategori "${namaKategori}" (${jumlahTampil} proyek).`;
    }
  });
});

// 2. Animasi Efek Mengetik Otomatis (Typing Effect)
const daftarKeahlian = [
  "Pengembangan Web (SnapVault)",
  "Pengolahan Citra Digital (Canny & LoG)",
  "Topologi Jaringan Komputer",
  "UI/UX Kreatif",
];
const elemenKetik = document.getElementById("typing-text");
let indeksKata = 0;
let indeksHuruf = 0;
let sedangMenghapus = false;

function jalankanEfekKetik() {
  const kataSekarang = daftarKeahlian[indeksKata];

  if (sedangMenghapus) {
    elemenKetik.textContent = kataSekarang.substring(0, indeksHuruf - 1);
    indeksHuruf--;
  } else {
    elemenKetik.textContent = kataSekarang.substring(0, indeksHuruf + 1);
    indeksHuruf++;
  }

  let kecepatan = sedangMenghapus ? 45 : 90;

  if (!sedangMenghapus && indeksHuruf === kataSekarang.length) {
    kecepatan = 1600;
    sedangMenghapus = true;
  } else if (sedangMenghapus && indeksHuruf === 0) {
    sedangMenghapus = false;
    indeksKata = (indeksKata + 1) % daftarKeahlian.length;
    kecepatan = 350;
  }

  setTimeout(jalankanEfekKetik, kecepatan);
}
jalankanEfekKetik();

// 3. Animasi Muncul Saat Scroll (Scroll Reveal)
const elemenReveal = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.12 },
);
elemenReveal.forEach((el) => observer.observe(el));

// 4. Tombol Salin Email Otomatis + Notifikasi Toast
const tombolSalinEmail = document.getElementById("copy-email-btn");
const notifikasiToast = document.getElementById("toast");

if (tombolSalinEmail) {
  tombolSalinEmail.addEventListener("click", () => {
    const email = tombolSalinEmail.getAttribute("data-email");
    navigator.clipboard.writeText(email).then(() => {
      notifikasiToast.classList.add("show");
      setTimeout(() => {
        notifikasiToast.classList.remove("show");
      }, 2800);
    });
  });
}
