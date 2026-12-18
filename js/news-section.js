/* ==========================================================================
   ไฟล์: js/news-section.js
   หน้าที่: สร้างส่วนที่ 4 — ข่าวสาร & กิจกรรม
           รองรับการแสดง "ภาพปกข่าว" และกดอ่านเพื่อเปิด Modal ดูเนื้อหาเต็ม + "ภาพงานทั้งหมด (Gallery)"
   ========================================================================== */

const DEFAULT_NEWS_LIST = [
  {
    image: 'assets/images/news/news-1.png',
    gallery: [
      'assets/images/news/news-1.png',
      'assets/images/banners/banner-1.png'
    ],
    title: 'การแสดงผลงานกรณีศึกษาทางการพยาบาล ณ ประเทศเกาหลีใต้',
    excerpt:
      'ผลงานวิชาการด้านการดูแลรักษาผู้ป่วยของหน่วยวิกฤติหัวใจ โรงพยาบาลกรุงเทพคริสเตียน โดย พว.จิราภรณ์ ต่วนกลิ่นคง และ พว.ฐิติมา พรมา ได้รับคัดเลือกให้นำเสนอผลงานวิชาการในรูปแบบโปสเตอร์ Poster Presentation หัวข้อ Interesting and Challenge case ในงานประชุมวิชาการนานาชาติ...',
    link: '/news'
  },
  {
    image: 'assets/images/news/news-1.png',
    gallery: ['assets/images/news/news-1.png'],
    title: 'การแสดงผลงานกรณีศึกษาทางการพยาบาล ณ ประเทศเกาหลีใต้',
    excerpt:
      'ผลงานวิชาการด้านการดูแลรักษาผู้ป่วยของหน่วยวิกฤติหัวใจ โรงพยาบาลกรุงเทพคริสเตียน โดย พว.จิราภรณ์ ต่วนกลิ่นคง และ พว.ฐิติมา พรมา ได้รับคัดเลือกให้นำเสนอผลงานวิชาการในรูปแบบโปสเตอร์ Poster Presentation หัวข้อ Interesting and Challenge case ในงานประชุมวิชาการนานาชาติ...',
    link: '/news'
  },
  {
    image: 'assets/images/news/news-1.png',
    gallery: ['assets/images/news/news-1.png'],
    title: 'การแสดงผลงานกรณีศึกษาทางการพยาบาล ณ ประเทศเกาหลีใต้',
    excerpt:
      'ผลงานวิชาการด้านการดูแลรักษาผู้ป่วยของหน่วยวิกฤติหัวใจ โรงพยาบาลกรุงเทพคริสเตียน โดย พว.จิราภรณ์ ต่วนกลิ่นคง และ พว.ฐิติมา พรมา ได้รับคัดเลือกให้นำเสนอผลงานวิชาการในรูปแบบโปสเตอร์ Poster Presentation หัวข้อ Interesting and Challenge case ในงานประชุมวิชาการนานาชาติ...',
    link: '/news'
  },
  {
    image: 'assets/images/news/news-1.png',
    gallery: ['assets/images/news/news-1.png'],
    title: 'การแสดงผลงานกรณีศึกษาทางการพยาบาล ณ ประเทศเกาหลีใต้',
    excerpt:
      'ผลงานวิชาการด้านการดูแลรักษาผู้ป่วยของหน่วยวิกฤติหัวใจ โรงพยาบาลกรุงเทพคริสเตียน โดย พว.จิราภรณ์ ต่วนกลิ่นคง และ พว.ฐิติมา พรมา ได้รับคัดเลือกให้นำเสนอผลงานวิชาการในรูปแบบโปสเตอร์ Poster Presentation หัวข้อ Interesting and Challenge case ในงานประชุมวิชาการนานาชาติ...',
    link: '/news'
  }
];

function getLatestNewsList() {
  try {
    const saved = localStorage.getItem('ksp_cms_v1_news');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (e) {}
  return DEFAULT_NEWS_LIST;
}
let NEWS_LIST = getLatestNewsList();

const TOTAL_NEWS_PAGES = 7;

function resolveNewsImg(rootPath, imgPath) {
  if (!imgPath) return '';
  if (imgPath.startsWith('data:') || imgPath.startsWith('http')) return imgPath;
  return rootPath + imgPath;
}

/**
 * ฟังก์ชันสร้าง HTML ส่วนข่าวสาร & กิจกรรม พร้อม Modal ดูภาพงานทั้งหมด
 */
function renderNewsSectionHTML(rootPath) {
  const cardsMarkup = NEWS_LIST.map(function (item, idx) {
    return `
      <article class="news-card">
        <div class="news-card-image-wrap" data-open-news="${idx}" role="button" tabindex="0" aria-label="ดูรายละเอียดและภาพงาน: ${item.title}">
          <img src="${resolveNewsImg(rootPath, item.image)}" alt="${item.title}" class="news-card-image" loading="lazy" />
        </div>
        <h3 class="news-card-title">${item.title}</h3>
        <p class="news-card-excerpt">${item.excerpt}</p>
        <button type="button" class="news-card-readmore" data-open-news="${idx}" style="background:none;border:none;padding:0;cursor:pointer;">
          อ่านทั้งหมด &amp; ดูภาพงาน
        </button>
      </article>
    `;
  }).join('');

  let dotsMarkup = '';
  for (let i = 0; i < TOTAL_NEWS_PAGES; i++) {
    const activeClass = i === 0 ? 'is-active' : '';
    dotsMarkup += `
      <button
        type="button"
        class="news-dot ${activeClass}"
        data-news-page="${i}"
        aria-label="หน้าที่ ${i + 1} ของข่าวสารและกิจกรรม"
      ></button>
    `;
  }

  return `
    <section class="news-section" aria-labelledby="news-heading">
      <div class="news-container">
        <div class="news-header">
          <h2 class="news-title" id="news-heading">ข่าวสาร &amp; กิจกรรม</h2>
          <div class="news-underline"></div>
        </div>

        <div class="news-grid" id="news-grid">
          ${cardsMarkup}
        </div>

        <div class="news-footer">
          <div class="news-pagination" id="news-pagination">
            ${dotsMarkup}
          </div>

          <a href="${rootPath}/news" class="news-view-all">
            <span>ดูข่าวสารกิจกรรม ทั้งหมด &gt;</span>
          </a>
        </div>
      </div>

      <!-- Modal แสดงรายละเอียดข่าว + ภาพปก + อัลบั้มภาพงานทั้งหมด -->
      <div class="ksp-modal-backdrop" id="news-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="news-modal-title">
        <div class="ksp-modal-dialog" style="max-width:820px;">
          <div class="ksp-modal-header">
            <div>
              <span class="ksp-modal-badge">ข่าวสาร &amp; กิจกรรม โรงพยาบาลโคกศรีสุพรรณ</span>
              <h3 class="ksp-modal-title" id="news-modal-title"></h3>
            </div>
            <button type="button" class="ksp-modal-close" id="news-modal-close" aria-label="ปิดหน้าต่าง">&times;</button>
          </div>
          <div class="ksp-modal-body" id="news-modal-body"></div>
          <div class="ksp-modal-footer">
            <button type="button" class="ksp-modal-ok-btn" id="news-modal-ok">ปิดหน้าต่าง</button>
          </div>
        </div>
      </div>

      <!-- Modal แสดงรูปภาพขนาดใหญ่ (เด้งขึ้นทันทีเมื่อกดดูรูปภาพ) -->
      <div class="ksp-modal-backdrop news-lightbox-backdrop" id="news-lightbox-backdrop" role="dialog" aria-modal="true" aria-labelledby="news-lightbox-title">
        <div class="ksp-modal-dialog news-lightbox-dialog">
          <div class="ksp-modal-header">
            <div>
              <span class="ksp-modal-badge">ดูรูปภาพขนาดใหญ่</span>
              <h3 class="ksp-modal-title" id="news-lightbox-title"></h3>
            </div>
            <button type="button" class="ksp-modal-close" id="news-lightbox-close" aria-label="ปิดรูปภาพ">&times;</button>
          </div>
          <div class="ksp-modal-body">
            <div class="news-lightbox-stage">
              <button type="button" class="news-lightbox-nav news-lightbox-prev" id="news-lightbox-prev" aria-label="รูปก่อนหน้า">&#8249;</button>
              <img id="news-lightbox-img" src="" alt="" class="news-lightbox-img" />
              <button type="button" class="news-lightbox-nav news-lightbox-next" id="news-lightbox-next" aria-label="รูปถัดไป">&#8250;</button>
            </div>
          </div>
          <div class="ksp-modal-footer">
            <span class="news-lightbox-counter" id="news-lightbox-counter"></span>
            <button type="button" class="ksp-modal-ok-btn" id="news-lightbox-ok">ปิดรูปภาพ</button>
          </div>
        </div>
      </div>
    </section>
  `;
}

document.addEventListener('DOMContentLoaded', function () {
  const normalizedPath = window.location.pathname.replace(/\\/g, '/');
  const isSubPage = normalizedPath.includes('/pages/');
  const rootPath = isSubPage ? '../' : '';

  const newsPlaceholder = document.getElementById('news-placeholder');
  if (!newsPlaceholder) return;

  function mountNews() {
    NEWS_LIST = getLatestNewsList();
    newsPlaceholder.innerHTML = renderNewsSectionHTML(rootPath);

  // เปิด Modal แสดงภาพปกและภาพงานทั้งหมดเมื่อกด "อ่านทั้งหมด" หรือกดที่รูปปกข่าว
  const modalBackdrop = document.getElementById('news-modal-backdrop');
  const modalTitle = document.getElementById('news-modal-title');
  const modalBody = document.getElementById('news-modal-body');
  const closeBtn = document.getElementById('news-modal-close');
  const okBtn = document.getElementById('news-modal-ok');

  // Modal ดูรูปภาพขนาดใหญ่ (Image Lightbox Modal)
  const lightboxBackdrop = document.getElementById('news-lightbox-backdrop');
  const lightboxTitle = document.getElementById('news-lightbox-title');
  const lightboxImg = document.getElementById('news-lightbox-img');
  const lightboxCounter = document.getElementById('news-lightbox-counter');
  const lightboxPrev = document.getElementById('news-lightbox-prev');
  const lightboxNext = document.getElementById('news-lightbox-next');
  const lightboxClose = document.getElementById('news-lightbox-close');
  const lightboxOk = document.getElementById('news-lightbox-ok');

  let lightboxState = { images: [], index: 0, title: '' };

  function renderLightboxImage() {
    if (!lightboxImg || lightboxState.images.length === 0) return;
    const total = lightboxState.images.length;
    const idx = ((lightboxState.index % total) + total) % total;
    lightboxState.index = idx;
    lightboxImg.src = lightboxState.images[idx];
    lightboxImg.alt = `${lightboxState.title || 'ภาพข่าว'} (${idx + 1}/${total})`;
    if (lightboxTitle) lightboxTitle.textContent = lightboxState.title || 'ดูรูปภาพขนาดใหญ่';
    if (lightboxCounter) lightboxCounter.textContent = `ภาพที่ ${idx + 1} จาก ${total}`;
    const hideNav = total <= 1;
    if (lightboxPrev) lightboxPrev.classList.toggle('is-hidden', hideNav);
    if (lightboxNext) lightboxNext.classList.toggle('is-hidden', hideNav);
  }

  function openNewsImageModal(images, startIndex, title) {
    if (!lightboxBackdrop || !Array.isArray(images) || images.length === 0) return;
    lightboxState = {
      images: images,
      index: Math.max(0, startIndex || 0),
      title: title || ''
    };
    renderLightboxImage();
    lightboxBackdrop.classList.add('is-open');
  }

  function closeNewsImageModal() {
    if (lightboxBackdrop) lightboxBackdrop.classList.remove('is-open');
  }

  if (lightboxPrev) {
    lightboxPrev.addEventListener('click', function () {
      lightboxState.index -= 1;
      renderLightboxImage();
    });
  }
  if (lightboxNext) {
    lightboxNext.addEventListener('click', function () {
      lightboxState.index += 1;
      renderLightboxImage();
    });
  }
  if (lightboxClose) lightboxClose.addEventListener('click', closeNewsImageModal);
  if (lightboxOk) lightboxOk.addEventListener('click', closeNewsImageModal);
  if (lightboxBackdrop) {
    lightboxBackdrop.addEventListener('click', function (e) {
      if (e.target === lightboxBackdrop) closeNewsImageModal();
    });
  }

  function openNewsModal(idx) {
    const item = NEWS_LIST[idx];
    if (!item || !modalBackdrop) return;

    modalTitle.textContent = item.title;
    const coverSrc = resolveNewsImg(rootPath, item.image);
    const galleryArr = Array.isArray(item.gallery) && item.gallery.length > 0 ? item.gallery : [item.image];
    const resolvedGallery = galleryArr.map(function (imgUrl) {
      return resolveNewsImg(rootPath, imgUrl);
    });

    const galleryImgsMarkup = resolvedGallery.map(function (resolvedUrl, gIdx) {
      return `<img src="${resolvedUrl}" data-select-news-img="${resolvedUrl}" data-gallery-idx="${gIdx}" alt="ภาพบรรยากาศงานที่ ${gIdx + 1}" class="news-modal-gallery-img" title="คลิกเพื่อเปิดดูรูปภาพขนาดใหญ่" />`;
    }).join('');

    const attachMarkup = (item.fileName && item.fileDataUrl) ? `
      <div style="margin: 14px 0 18px; padding: 12px 16px; background: #f0fdfa; border: 1px solid #99f6e4; border-radius: 10px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px;">
        <div style="font-size: 0.92rem; color: #115e59; font-weight: 500;">
          📎 ไฟล์แนบเอกสาร: <strong>${item.fileName}</strong>${item.fileSize ? ` (${item.fileSize})` : ''}
        </div>
        <a href="${item.fileDataUrl}" download="${item.fileName}" style="display: inline-flex; align-items: center; gap: 6px; padding: 8px 14px; background: #0f766e; color: #ffffff; border-radius: 8px; text-decoration: none; font-size: 0.88rem; font-weight: 500;">
          ⬇ ดาวน์โหลดไฟล์แนบ
        </a>
      </div>
    ` : '';

    modalBody.innerHTML = `
      <img id="news-modal-main-cover" src="${coverSrc}" alt="${item.title}" class="news-modal-cover" title="คลิกเพื่อเปิดดูรูปภาพขนาดใหญ่" />
      <p>${item.excerpt}</p>
      ${attachMarkup}
      <h4 class="news-modal-gallery-title">อัลบั้มภาพงานทั้งหมด (${resolvedGallery.length} ภาพ — คลิกที่รูปเพื่อเปิดดูขนาดใหญ่)</h4>
      <div class="news-modal-gallery-grid">
        ${galleryImgsMarkup}
      </div>
    `;

    const mainCoverEl = document.getElementById('news-modal-main-cover');
    if (mainCoverEl) {
      mainCoverEl.addEventListener('click', function () {
        const currentSrc = mainCoverEl.getAttribute('src') || coverSrc;
        const foundIdx = resolvedGallery.indexOf(currentSrc);
        if (foundIdx >= 0) {
          openNewsImageModal(resolvedGallery, foundIdx, item.title);
        } else {
          openNewsImageModal([currentSrc].concat(resolvedGallery), 0, item.title);
        }
      });
    }

    modalBody.querySelectorAll('[data-select-news-img]').forEach(function (thumbEl) {
      thumbEl.addEventListener('click', function () {
        const targetSrc = thumbEl.getAttribute('data-select-news-img');
        const gIdx = Number(thumbEl.getAttribute('data-gallery-idx')) || 0;
        if (mainCoverEl && targetSrc) {
          mainCoverEl.src = targetSrc;
        }
        openNewsImageModal(resolvedGallery, gIdx, item.title);
      });
    });

    modalBackdrop.classList.add('is-open');
  }

  function closeNewsModal() {
    closeNewsImageModal();
    if (modalBackdrop) modalBackdrop.classList.remove('is-open');
  }

  newsPlaceholder.querySelectorAll('[data-open-news]').forEach(function (el) {
    el.addEventListener('click', function () {
      const idx = Number(el.getAttribute('data-open-news'));
      openNewsModal(idx);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeNewsModal);
  if (okBtn) okBtn.addEventListener('click', closeNewsModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', function (e) {
      if (e.target === modalBackdrop) closeNewsModal();
    });
  }

  const newsDots = newsPlaceholder.querySelectorAll('.news-dot');
  const newsGrid = document.getElementById('news-grid');

  newsDots.forEach(function (dot) {
    dot.addEventListener('click', function () {
      const selectedIdx = Number(dot.getAttribute('data-news-page'));
      newsDots.forEach(function (d, idx) {
        d.classList.toggle('is-active', idx === selectedIdx);
      });
      if (newsGrid) {
        newsGrid.style.opacity = '0.45';
        setTimeout(function () {
          newsGrid.style.opacity = '1';
        }, 160);
      }
    });
  });
  } // end mountNews

  mountNews();

  document.addEventListener('keydown', function (e) {
    const lb = document.getElementById('news-lightbox-backdrop');
    if (lb && lb.classList.contains('is-open')) {
      if (e.key === 'Escape') {
        lb.classList.remove('is-open');
      } else if (e.key === 'ArrowLeft') {
        const prevBtn = document.getElementById('news-lightbox-prev');
        if (prevBtn && !prevBtn.classList.contains('is-hidden')) prevBtn.click();
      } else if (e.key === 'ArrowRight') {
        const nextBtn = document.getElementById('news-lightbox-next');
        if (nextBtn && !nextBtn.classList.contains('is-hidden')) nextBtn.click();
      }
      return;
    }

    const nm = document.getElementById('news-modal-backdrop');
    if (nm && nm.classList.contains('is-open') && e.key === 'Escape') {
      nm.classList.remove('is-open');
    }
  });

  window.addEventListener('ksp:cms-synced', function (e) {
    if (e.detail && e.detail.hasChanges) {
      mountNews();
    }
  });
});
