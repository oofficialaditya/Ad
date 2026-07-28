/* ==========================================================================
   PORTFOLIO.JS - MASONRY GALLERY FILTERING & LIGHTBOX MODAL
   ========================================================================== */

const portfolioData = [
  {
    id: 1,
    title: "Cyberpunk Brand Identity",
    category: "branding",
    categoryName: "Brand Identity",
    image: "/assets/images/portfolio-1.svg",
    description: "A complete futuristic visual identity system for an esports & tech hardware brand, including vector logos, typography guidelines, packaging, and digital assets.",
    tools: ["Illustrator", "Photoshop", "Figma"],
    year: "2026"
  },
  {
    id: 2,
    title: "The Fantasy Realm Movie Poster",
    category: "posters",
    categoryName: "Posters & Albums",
    image: "/assets/images/portfolio-2.svg",
    description: "A cinematic film poster created with complex digital painting, 3D lighting compositing, and custom high-contrast serif typography.",
    tools: ["Photoshop", "Blender", "After Effects"],
    year: "2026"
  },
  {
    id: 3,
    title: "Apex Esports Championship Poster",
    category: "sports",
    categoryName: "Sports & Gaming",
    image: "/assets/images/portfolio-3.svg",
    description: "High-energy game day graphics and tournament promotional posters designed for global esports arenas.",
    tools: ["Photoshop", "Illustrator"],
    year: "2025"
  },
  {
    id: 4,
    title: "Nocturne Luxury Perfume 3D Render",
    category: "3d",
    categoryName: "UI & 3D Render",
    image: "/assets/images/portfolio-4.svg",
    description: "Photorealistic 3D product visualization, bottle glass physics, studio raytracing, and high-end cosmetic packaging design.",
    tools: ["Blender", "Figma", "Photoshop"],
    year: "2026"
  },
  {
    id: 5,
    title: "Viral 10M CTR YouTube Suite",
    category: "thumbnails",
    categoryName: "Thumbnails",
    image: "/assets/images/portfolio-5.svg",
    description: "High CTR YouTube thumbnail design optimized for maximum engagement, clear focal hierarchy, and expressive character cutouts.",
    tools: ["Photoshop", "Canva"],
    year: "2026"
  },
  {
    id: 6,
    title: "FinTech Mobile App Architecture",
    category: "3d",
    categoryName: "UI & 3D Render",
    image: "/assets/images/portfolio-6.svg",
    description: "Sleek dark-mode financial mobile dashboard featuring glowing interactive charts, glassmorphism cards, and intuitive micro-interactions.",
    tools: ["Figma", "After Effects"],
    year: "2025"
  },
  {
    id: 7,
    title: "Acoustic Voices Album Art",
    category: "posters",
    categoryName: "Posters & Albums",
    image: "/assets/images/portfolio-7.svg",
    description: "Aesthetic vinyl cover art design featuring minimal vector wave geometry, organic textures, and editorial typography.",
    tools: ["Illustrator", "InDesign"],
    year: "2025"
  },
  {
    id: 8,
    title: "GenAI Prompt Visual Identity",
    category: "branding",
    categoryName: "Brand Identity",
    image: "/assets/images/portfolio-8.svg",
    description: "Visual identity and design prompt architecture created for an AI generative artwork studio.",
    tools: ["Figma", "Midjourney", "Photoshop"],
    year: "2026"
  }
];

document.addEventListener('DOMContentLoaded', () => {
  const gridContainer = document.getElementById('portfolioGrid');
  const filterBtns = document.querySelectorAll('.filter-tab-btn');
  const modal = document.getElementById('lightboxModal');
  const modalClose = document.getElementById('lightboxClose');
  const modalImg = document.getElementById('lightboxImg');
  const modalTitle = document.getElementById('lightboxTitle');
  const modalCat = document.getElementById('lightboxCategory');
  const modalDesc = document.getElementById('lightboxDesc');
  const modalTools = document.getElementById('lightboxTools');

  if (!gridContainer) return;

  // Render Portfolio Grid Items
  function renderPortfolioItems(items) {
    gridContainer.innerHTML = '';
    items.forEach((item, index) => {
      const card = document.createElement('div');
      card.className = 'portfolio-card fade-in-up visible';
      card.setAttribute('data-category', item.category);
      card.setAttribute('data-id', item.id);

      const isTall = index % 3 === 1;

      card.innerHTML = `
        <div class="portfolio-image-wrapper ${isTall ? 'tall' : ''}">
          <img src="${item.image}" alt="${item.title}" loading="lazy" />
          <div class="portfolio-overlay">
            <span class="portfolio-category-badge">${item.categoryName}</span>
            <h3 class="portfolio-item-title">${item.title}</h3>
            <button class="portfolio-view-btn">
              View Project <i class="fas fa-arrow-right"></i>
            </button>
          </div>
        </div>
      `;

      card.addEventListener('click', () => openLightbox(item));
      gridContainer.appendChild(card);
    });
  }

  // Initial Render
  renderPortfolioItems(portfolioData);

  // Category Filtering Event
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');
      if (filter === 'all') {
        renderPortfolioItems(portfolioData);
      } else {
        const filtered = portfolioData.filter((item) => item.category === filter);
        renderPortfolioItems(filtered);
      }
    });
  });

  // Open Lightbox Modal
  function openLightbox(item) {
    if (!modal) return;
    modalImg.src = item.image;
    modalTitle.textContent = item.title;
    modalCat.textContent = item.categoryName + ' • ' + item.year;
    modalDesc.textContent = item.description;

    modalTools.innerHTML = item.tools
      .map((tool) => `<span class="social-pill-btn" style="padding: 6px 14px; font-size: 0.8rem;"><i class="fas fa-check-circle"></i> ${tool}</span>`)
      .join('');

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  // Close Lightbox Modal
  if (modalClose) {
    modalClose.addEventListener('click', closeLightbox);
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
      closeLightbox();
    }
  });

  function closeLightbox() {
    if (modal) {
      modal.classList.remove('active');
      document.body.style.overflow = 'auto';
    }
  }
});
