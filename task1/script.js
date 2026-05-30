const images = [
    { id: 1, src: 'https://images.unsplash.com/photo-1682687220742-aba13b6e50ba', category: 'nature', title: 'Mountain Range' },
    { id: 2, src: 'https://images.unsplash.com/photo-1518770660439-4636190af475', category: 'technology', title: 'Circuit Board' },
    { id: 3, src: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05', category: 'travel', title: 'Airplane Wing' },
    { id: 4, src: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba', category: 'animals', title: 'Cute Cat' },
    { id: 5, src: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e', category: 'nature', title: 'Forest Path' },
    { id: 6, src: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085', category: 'technology', title: 'Laptop Desk' },
    { id: 7, src: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1', category: 'travel', title: 'Boat on Lake' },
    { id: 8, src: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1', category: 'animals', title: 'Dog Portrait' },
    { id: 9, src: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e', category: 'nature', title: 'Majestic Mountains' },
    { id: 10, src: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97', category: 'technology', title: 'Coding Setup' },
    { id: 11, src: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828', category: 'travel', title: 'Tropical Beach' },
    { id: 12, src: 'https://images.unsplash.com/photo-1534567153574-2b12153a87f0', category: 'animals', title: 'Wild Tiger' },
];

const galleryGrid = document.getElementById('galleryGrid');
const searchInput = document.getElementById('searchInput');
const filterBtns = document.querySelectorAll('.filter-btn');
const imageCount = document.getElementById('imageCount');
const themeToggle = document.getElementById('themeToggle');

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');

let currentImages = [...images];
let currentImageIndex = 0;

function renderGallery(imagesToRender) {
    galleryGrid.innerHTML = '';
    imagesToRender.forEach((img, index) => {
        const item = document.createElement('div');
        item.className = 'gallery-item';
        item.style.animationDelay = `${index * 0.05}s`;
        item.innerHTML = `
            <img src="${img.src}?auto=format&fit=crop&w=800&q=80" alt="${img.title}" loading="lazy">
            <div class="item-overlay">
                <span class="item-category" style="font-size:0.8rem;text-transform:uppercase;color:#cbd5e1;">${img.category}</span>
                <h3 class="item-title" style="font-weight:600;font-size:1.1rem;">${img.title}</h3>
            </div>
        `;
        item.addEventListener('click', () => openLightbox(index, imagesToRender));
        galleryGrid.appendChild(item);
    });
    imageCount.textContent = imagesToRender.length;
}

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        filterImages(btn.dataset.filter, searchInput.value.toLowerCase());
    });
});

searchInput.addEventListener('input', (e) => {
    filterImages(document.querySelector('.filter-btn.active').dataset.filter, e.target.value.toLowerCase());
});

function filterImages(category, searchTerm) {
    currentImages = images.filter(img => {
        const matchesCategory = category === 'all' || img.category === category;
        const matchesSearch = img.title.toLowerCase().includes(searchTerm) || img.category.toLowerCase().includes(searchTerm);
        return matchesCategory && matchesSearch;
    });
    renderGallery(currentImages);
}

function openLightbox(index, imageArray) {
    currentImageIndex = index;
    updateLightboxImage();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

function updateLightboxImage() {
    lightboxImg.src = `${currentImages[currentImageIndex].src}?auto=format&fit=crop&w=1200&q=90`;
}

function nextImage() {
    currentImageIndex = (currentImageIndex + 1) % currentImages.length;
    updateLightboxImage();
}

function prevImage() {
    currentImageIndex = (currentImageIndex - 1 + currentImages.length) % currentImages.length;
    updateLightboxImage();
}

lightboxClose.addEventListener('click', closeLightbox);
lightboxNext.addEventListener('click', nextImage);
lightboxPrev.addEventListener('click', prevImage);

lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') nextImage();
    if (e.key === 'ArrowLeft') prevImage();
});

themeToggle.addEventListener('click', () => {
    const isDark = document.body.dataset.theme === 'dark';
    document.body.dataset.theme = isDark ? 'light' : 'dark';
    themeToggle.innerHTML = isDark ? '<i class="fas fa-moon"></i>' : '<i class="fas fa-sun"></i>';
});

renderGallery(images);
