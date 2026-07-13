/* ============================================================
   1. MENU HAMBURGER (mobile navigation)
   ============================================================ */
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  hamburger.classList.toggle('open');
});

// Tutup menu mobile setiap kali salah satu link diklik
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});

/* ============================================================
   2. HIGHLIGHT MENU AKTIF SESUAI SECTION YANG SEDANG DILIHAT
   ============================================================ */
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  let current = '';

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navItems.forEach(item => {
    item.classList.remove('active');
    if (item.getAttribute('href') === `#${current}`) {
      item.classList.add('active');
    }
  });

  // Tombol "kembali ke atas" muncul setelah scroll agak jauh
  const backToTop = document.getElementById('backToTop');
  if (window.scrollY > 400) {
    backToTop.classList.add('show');
  } else {
    backToTop.classList.remove('show');
  }
});

document.getElementById('backToTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ============================================================
   3. EFEK MENGETIK OTOMATIS DI HERO
   ============================================================ */
const typingText = document.getElementById('typingText');
const words = [ 'Mahasiswa Komputerisasi Akuntansi', 'Pecinta Warna Pastel'];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  const currentWord = words[wordIndex];

  if (isDeleting) {
    charIndex--;
  } else {
    charIndex++;
  }

  typingText.textContent = currentWord.substring(0, charIndex);

  let speed = isDeleting ? 60 : 110;

  if (!isDeleting && charIndex === currentWord.length) {
    speed = 1400; // jeda sebentar saat kata selesai diketik
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    speed = 400;
  }

  setTimeout(typeEffect, speed);
}

typeEffect();

/* ============================================================
   4. ANIMASI PROGRESS BAR SKILLS (muncul saat discroll ke section)
   ============================================================ */
const skillFills = document.querySelectorAll('.skill-fill');

const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const fill = entry.target;
      fill.style.width = fill.dataset.width + '%';
      skillObserver.unobserve(fill); // cukup animasi sekali saja
    }
  });
}, { threshold: 0.4 });

skillFills.forEach(fill => skillObserver.observe(fill));

/* ============================================================
   5. FILTER PORTFOLIO (Semua / Web / Design)
   ============================================================ */
const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioCards = document.querySelectorAll('.portfolio-card');

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    // set tombol aktif
    filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');

    const filter = button.dataset.filter;

    portfolioCards.forEach(card => {
      const category = card.dataset.category;
      const match = filter === 'all' || filter === category;
      card.classList.toggle('hide', !match);
    });
  });
});

/* ============================================================
   6. LIGHTBOX UNTUK GALLERY (klik foto -> tampil besar)
   ============================================================ */
const galleryBoxes = document.querySelectorAll('.gallery-box');
const lightbox = document.getElementById('lightbox');
const lightboxContent = document.getElementById('lightboxContent');
const lightboxClose = document.getElementById('lightboxClose');

galleryBoxes.forEach(box => {

    box.addEventListener('click', () => {

        const img = box.querySelector('img');

        lightboxContent.innerHTML =
        `<img src="${img.src}" alt="${img.alt}">`;

        lightbox.classList.add('open');

    });

});

function closeLightbox() {
  lightbox.classList.remove('open');
}

lightboxClose.addEventListener('click', closeLightbox);

// Klik di luar foto (area gelap) juga menutup lightbox
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});

// Tombol Escape untuk menutup lightbox
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
});

/* ============================================================
   7. VALIDASI FORM CONTACT (tanpa reload halaman)
   ============================================================ */
const contactForm = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const formSuccess = document.getElementById('formSuccess');

function showError(input, errorId, message) {
  input.classList.add('invalid');
  document.getElementById(errorId).textContent = message;
}

function clearError(input, errorId) {
  input.classList.remove('invalid');
  document.getElementById(errorId).textContent = '';
}

contactForm.addEventListener('submit', (e) => {
  e.preventDefault(); // Website ini statis, jadi kita cegat submit aslinya
  let isValid = true;

  // Validasi nama
  if (nameInput.value.trim().length < 3) {
    showError(nameInput, 'nameError', 'Nama minimal 3 karakter ya.');
    isValid = false;
  } else {
    clearError(nameInput, 'nameError');
  }

  // Validasi email pakai regex sederhana
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(emailInput.value.trim())) {
    showError(emailInput, 'emailError', 'Format email belum valid.');
    isValid = false;
  } else {
    clearError(emailInput, 'emailError');
  }

  // Validasi pesan
  if (messageInput.value.trim().length < 10) {
    showError(messageInput, 'messageError', 'Pesan minimal 10 karakter.');
    isValid = false;
  } else {
    clearError(messageInput, 'messageError');
  }

  if (isValid) {
    formSuccess.classList.add('show');
    contactForm.reset();

    // Sembunyikan lagi notifikasi sukses setelah beberapa detik
    setTimeout(() => formSuccess.classList.remove('show'), 4000);
  } else {
    formSuccess.classList.remove('show');
  }
});

/* ============================================================
   8. TAHUN OTOMATIS DI FOOTER
   ============================================================ */
document.getElementById('year').textContent = new Date().getFullYear();
