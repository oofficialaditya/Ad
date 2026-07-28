/* ==========================================================================
   MAIN.JS - PRELOADER, MOBILE MENU, TESTIMONIALS & CONTACT FORM
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Preloader Logic
  const preloader = document.getElementById('preloader');
  const countEl = document.getElementById('preloaderCount');
  const fillEl = document.getElementById('preloaderFill');

  if (preloader && countEl && fillEl) {
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.floor(Math.random() * 8) + 4;
      if (progress > 100) progress = 100;

      countEl.textContent = `${progress}%`;
      fillEl.style.width = `${progress}%`;

      if (progress === 100) {
        clearInterval(interval);
        setTimeout(() => {
          preloader.style.opacity = '0';
          preloader.style.visibility = 'hidden';
          document.body.style.overflow = 'auto';
        }, 500);
      }
    }, 40);
  }

  // Mobile Drawer Toggle
  const navToggleBtn = document.getElementById('navToggleBtn');
  const navMenu = document.querySelector('.nav-menu');

  if (navToggleBtn && navMenu) {
    navToggleBtn.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      const icon = navToggleBtn.querySelector('i');
      if (icon) {
        if (navMenu.classList.contains('open')) {
          icon.className = 'fas fa-times';
        } else {
          icon.className = 'fas fa-bars';
        }
      }
    });
  }

  // Testimonials Carousel Slider Logic
  const track = document.getElementById('testimonialTrack');
  const prevBtn = document.getElementById('prevTestimonial');
  const nextBtn = document.getElementById('nextTestimonial');

  if (track && prevBtn && nextBtn) {
    let currentIndex = 0;
    const cards = track.querySelectorAll('.testimonial-card');
    const total = cards.length;

    function getItemsPerPage() {
      if (window.innerWidth < 768) return 1;
      if (window.innerWidth < 1200) return 2;
      return 3;
    }

    function updateSlider() {
      const itemsPerPage = getItemsPerPage();
      const maxIndex = total - itemsPerPage;
      if (currentIndex > maxIndex) currentIndex = maxIndex;
      if (currentIndex < 0) currentIndex = 0;

      const cardWidth = cards[0].getBoundingClientRect().width + 28; // 28px gap
      track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
    }

    nextBtn.addEventListener('click', () => {
      const itemsPerPage = getItemsPerPage();
      if (currentIndex < total - itemsPerPage) {
        currentIndex++;
        updateSlider();
      } else {
        currentIndex = 0;
        updateSlider();
      }
    });

    prevBtn.addEventListener('click', () => {
      if (currentIndex > 0) {
        currentIndex--;
        updateSlider();
      } else {
        const itemsPerPage = getItemsPerPage();
        currentIndex = total - itemsPerPage;
        updateSlider();
      }
    });

    window.addEventListener('resize', updateSlider);
  }

  // Contact Form Submission / Project Booking Dialog
  const bookCallBtns = document.querySelectorAll('.book-call-btn, .contact-cta-huge');
  
  bookCallBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      showNotificationModal('Schedule a Strategy Call', 'Ready to bring your vision to life? Email me at aditya.design@example.com or reach out via WhatsApp for immediate response.');
    });
  });

  // Simple Notification Toast/Modal Builder
  function showNotificationModal(title, message) {
    const noticeBox = document.createElement('div');
    noticeBox.style.cssText = `
      position: fixed;
      bottom: 30px;
      right: 30px;
      max-width: 380px;
      background: #0D1010;
      border: 1px solid #17D85D;
      border-radius: 16px;
      padding: 20px 24px;
      color: #FFF;
      box-shadow: 0 10px 30px rgba(0,0,0,0.8), 0 0 20px rgba(23,216,93,0.3);
      z-index: 99999;
      font-family: 'Space Grotesk', sans-serif;
      animation: slideIn 0.4s ease-out;
    `;

    noticeBox.innerHTML = `
      <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom: 8px;">
        <h4 style="font-family:'Plus Jakarta Sans', sans-serif; color:#17D85D; margin:0; font-size:1.1rem;"><i class="fas fa-paper-plane"></i> ${title}</h4>
        <button id="closeToast" style="background:none; border:none; color:#BDBDBD; cursor:pointer; font-size:1rem;"><i class="fas fa-times"></i></button>
      </div>
      <p style="font-size:0.88rem; color:#BDBDBD; margin:0; line-height:1.5;">${message}</p>
    `;

    document.body.appendChild(noticeBox);

    document.getElementById('closeToast').addEventListener('click', () => {
      noticeBox.remove();
    });

    setTimeout(() => {
      if (document.body.contains(noticeBox)) {
        noticeBox.remove();
      }
    }, 6000);
  }
});
