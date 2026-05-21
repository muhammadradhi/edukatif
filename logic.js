// ============================================
// EDUINKLUSIF - Platform Edukasi Inklusif
// logic.js
// ============================================

// ===== COURSES DATA =====
const coursesData = [
    {
        id: 1, title: "Pemrograman Web Dasar", desc: "Belajar HTML, CSS, dan JavaScript dari nol hingga bisa membuat website",
        category: "programming", level: "Pemula", students: 2400, rating: 4.8,
        gradient: "linear-gradient(135deg, #667eea, #764ba2)", icon: "fa-code", price: "Gratis"
    },
    {
        id: 2, title: "Python untuk Pemula", desc: "Kuasai bahasa pemrograman Python yang populer dan serbaguna",
        category: "programming", level: "Pemula", students: 3100, rating: 4.9,
        gradient: "linear-gradient(135deg, #11998e, #38ef7d)", icon: "fa-laptop-code", price: "Gratis"
    },
    {
        id: 3, title: "React.js Modern", desc: "Bangun aplikasi web modern dengan React.js dan hooks",
        category: "programming", level: "Menengah", students: 1800, rating: 4.7,
        gradient: "linear-gradient(135deg, #6a11cb, #2575fc)", icon: "fa-react", price: "Gratis"
    },
    {
        id: 4, title: "Desain Grafis untuk Pemula", desc: "Kuasai Canva, Figma, dan prinsip desain visual yang menarik",
        category: "design", level: "Pemula", students: 1800, rating: 4.9,
        gradient: "linear-gradient(135deg, #f093fb, #f5576c)", icon: "fa-paint-brush", price: "Gratis"
    },
    {
        id: 5, title: "UI/UX Design Masterclass", desc: "Pelajari cara mendesain antarmuka yang user-friendly",
        category: "design", level: "Menengah", students: 1200, rating: 4.8,
        gradient: "linear-gradient(135deg, #fa709a, #fee140)", icon: "fa-pen-nib", price: "Gratis"
    },
    {
        id: 6, title: "Matematika SMP Lengkap", desc: "Aljabar, geometri, statistika, dan semua materi matematika SMP",
        category: "math", level: "Semua Level", students: 3100, rating: 4.7,
        gradient: "linear-gradient(135deg, #4facfe, #00f2fe)", icon: "fa-calculator", price: "Gratis"
    },
    {
        id: 7, title: "Fisika Dasar SMA", desc: "Mekanika, termodinamika, optika, dan gelombang",
        category: "math", level: "Menengah", students: 2200, rating: 4.6,
        gradient: "linear-gradient(135deg, #a18cd1, #fbc2eb)", icon: "fa-atom", price: "Gratis"
    },
    {
        id: 8, title: "Bahasa Inggris Conversational", desc: "Kuasai percakapan bahasa Inggris untuk kehidupan sehari-hari",
        category: "language", level: "Pemula", students: 4200, rating: 4.9,
        gradient: "linear-gradient(135deg, #43e97b, #38f9d7)", icon: "fa-language", price: "Gratis"
    },
    {
        id: 9, title: "Bahasa Jepang N5", desc: "Belajar hiragana, katakana, dan kosakata dasar bahasa Jepang",
        category: "language", level: "Pemula", students: 2800, rating: 4.8,
        gradient: "linear-gradient(135deg, #ff9a9e, #fecfef)", icon: "fa-torii-gate", price: "Gratis"
    },
    {
        id: 10, title: "Biologi SMA Lengkap", desc: "Sel, genetika, evolusi, ekologi, dan sistem tubuh manusia",
        category: "science", level: "Menengah", students: 1900, rating: 4.7,
        gradient: "linear-gradient(135deg, #96fbc4, #f9f586)", icon: "fa-dna", price: "Gratis"
    },
    {
        id: 11, title: "Kimia Dasar", desc: "Tabel periodik, ikatan kimia, reaksi, dan stoikiometri",
        category: "science", level: "Pemula", students: 1500, rating: 4.6,
        gradient: "linear-gradient(135deg, #c471f5, #fa71cd)", icon: "fa-flask", price: "Gratis"
    },
    {
        id: 12, title: "Data Science dengan Python", desc: "Analisis data, visualisasi, dan machine learning dasar",
        category: "programming", level: "Lanjutan", students: 1600, rating: 4.8,
        gradient: "linear-gradient(135deg, #48c6ef, #6f86d6)", icon: "fa-chart-bar", price: "Gratis"
    }
];

// ===== GLOBAL STATE =====
let currentPage = 'home';
let currentCourseFilter = 'all';
let currentCoursePage = 1;
let coursesPerPage = 6;
let testimonialIndex = 0;
let searchOpen = false;
let notifOpen = false;

// ===== PAGE NAVIGATION =====
function showPage(pageName) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });

    // Show target page
    const targetPage = document.getElementById(`page-${pageName}`);
    if (targetPage) {
        targetPage.classList.add('active');
    }

    // Update nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.dataset.page === pageName) {
            link.classList.add('active');
        }
    });

    currentPage = pageName;

    // Close mobile menu
    document.getElementById('navLinks').classList.remove('active');

    // Close overlays
    closeSearch();
    closeNotif();

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Initialize page-specific content
    if (pageName === 'courses') {
        renderCourses();
    }
}

// ===== MOBILE MENU =====
function toggleMenu() {
    const navLinks = document.getElementById('navLinks');
    navLinks.classList.toggle('active');
}

// ===== SEARCH =====
function toggleSearch() {
    const overlay = document.getElementById('searchOverlay');
    searchOpen = !searchOpen;
    if (searchOpen) {
        overlay.classList.add('active');
        document.getElementById('searchInput').focus();
    } else {
        overlay.classList.remove('active');
    }
}

function closeSearch() {
    searchOpen = false;
    document.getElementById('searchOverlay').classList.remove('active');
}

function handleSearch(e) {
    if (e.key === 'Enter') {
        performSearch();
    }
}

function performSearch() {
    const query = document.getElementById('searchInput').value.toLowerCase().trim();
    const results = document.getElementById('searchResults');

    if (!query) {
        results.innerHTML = '<p style="padding: 20px; color: #888;">Ketik sesuatu untuk mencari...</p>';
        return;
    }

    const found = coursesData.filter(c =>
        c.title.toLowerCase().includes(query) ||
        c.desc.toLowerCase().includes(query) ||
        c.category.toLowerCase().includes(query)
    );

    if (found.length === 0) {
        results.innerHTML = '<p style="padding: 20px; color: #888; text-align: center;">Tidak ada hasil ditemukan 😢</p>';
    } else {
        results.innerHTML = found.map(c => `
            <div class="search-result-item" onclick="showPage('courses'); closeSearch();" style="padding: 12px 20px; cursor: pointer; border-bottom: 1px solid #eee; display: flex; align-items: center; gap: 12px;">
                <div style="width: 40px; height: 40px; background: ${c.gradient}; border-radius: 8px; display: flex; align-items: center; justify-content: center; color: white;">
                    <i class="fas ${c.icon}"></i>
                </div>
                <div>
                    <strong style="font-size: 0.9rem;">${c.title}</strong>
                    <p style="font-size: 0.75rem; color: #888; margin: 0;">${c.category} • ${c.students} siswa</p>
                </div>
            </div>
        `).join('');
    }

    results.style.background = 'white';
    results.style.borderRadius = '0 0 16px 16px';
    results.style.maxWidth = '600px';
    results.style.margin = '0 auto';
}

// ===== NOTIFICATIONS =====
function toggleNotif() {
    const panel = document.getElementById('notifPanel');
    notifOpen = !notifOpen;
    panel.classList.toggle('active', notifOpen);
}

function closeNotif() {
    notifOpen = false;
    document.getElementById('notifPanel').classList.remove('active');
}

function markAllRead() {
    document.querySelectorAll('.notif-item.unread').forEach(item => {
        item.classList.remove('unread');
    });
    document.querySelector('.notif-badge').style.display = 'none';
    showToast('Sukses', 'Semua notifikasi telah ditandai dibaca', 'success');
}

// ===== RENDER COURSES =====
function renderCourses() {
    const grid = document.getElementById('coursesGrid');
    let filtered = currentCourseFilter === 'all'
        ? coursesData
        : coursesData.filter(c => c.category === currentCourseFilter);

    // Search filter
    const searchQuery = document.getElementById('courseSearch')?.value?.toLowerCase() || '';
    if (searchQuery) {
        filtered = filtered.filter(c =>
            c.title.toLowerCase().includes(searchQuery) ||
            c.desc.toLowerCase().includes(searchQuery)
        );
    }

    const totalPages = Math.ceil(filtered.length / coursesPerPage);
    if (currentCoursePage > totalPages) currentCoursePage = 1;

    const start = (currentCoursePage - 1) * coursesPerPage;
    const paged = filtered.slice(start, start + coursesPerPage);

    grid.innerHTML = paged.map(c => `
        <div class="course-card" data-category="${c.category}">
            <div class="course-card-thumb" style="background: ${c.gradient};">
                <i class="fas ${c.icon}"></i>
                <span class="course-level">${c.level}</span>
            </div>
            <div class="course-card-body">
                <h3>${c.title}</h3>
                <p class="course-desc">${c.desc}</p>
                <div class="course-card-meta">
                    <span><i class="fas fa-user"></i> ${formatNumber(c.students)} siswa</span>
                    <span><i class="fas fa-star"></i> ${c.rating}</span>
                </div>
                <div class="course-card-footer">
                    <span class="course-price"><span class="free-badge">${c.price}</span></span>
                    <button class="btn btn-sm btn-primary" onclick="enrollCourse('${c.title}')">
                        <i class="fas fa-plus"></i> Ikuti
                    </button>
                </div>
            </div>
        </div>
    `).join('');

    renderPagination(totalPages);
}

function formatNumber(num) {
    return num >= 1000 ? (num / 1000).toFixed(1) + 'k' : num;
}

function filterCourses(category, btn) {
    currentCourseFilter = category;
    currentCoursePage = 1;

    document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
    if (btn) btn.classList.add('active');

    renderCourses();
}

function searchCourses() {
    currentCoursePage = 1;
    renderCourses();
}

function renderPagination(totalPages) {
    const container = document.getElementById('pageNumbers');
    if (!container) return;

    let html = '';
    for (let i = 1; i <= totalPages; i++) {
        html += `<button class="page-num ${i === currentCoursePage ? 'active' : ''}" onclick="goToPage(${i})">${i}</button>`;
    }
    container.innerHTML = html;

    const prev = document.getElementById('prevPage');
    const next = document.getElementById('nextPage');
    if (prev) prev.style.visibility = currentCoursePage <= 1 ? 'hidden' : 'visible';
    if (next) next.style.visibility = currentCoursePage >= totalPages ? 'hidden' : 'visible';
}

function changePage(dir) {
    currentCoursePage += dir;
    renderCourses();
}

function goToPage(page) {
    currentCoursePage = page;
    renderCourses();
}

function enrollCourse(title) {
    showToast('Berhasil! 🎉', `Kamu telah terdaftar di "${title}"`, 'success');
}

// ===== TESTIMONIALS =====
function goToTestimonial(index) {
    testimonialIndex = index;
    const cards = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.dot');

    cards.forEach(c => c.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));

    cards[index].classList.add('active');
    dots[index].classList.add('active');
}

// Auto-rotate testimonials
setInterval(() => {
    const cards = document.querySelectorAll('.testimonial-card');
    if (cards.length === 0) return;
    testimonialIndex = (testimonialIndex + 1) % cards.length;
    goToTestimonial(testimonialIndex);
}, 5000);

// ===== COUNTER ANIMATION =====
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number[data-target]');
    counters.forEach(counter => {
        const target = parseInt(counter.dataset.target);
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            counter.textContent = Math.floor(current).toLocaleString();
        }, 16);
    });
}

// ===== TASK CHECKBOX =====
function toggleTask(checkbox) {
    const taskItem = checkbox.closest('.task-item');
    if (checkbox.checked) {
        taskItem.classList.add('completed');
        showToast('Hebat! ✅', 'Tugas berhasil diselesaikan!', 'success');
    } else {
        taskItem.classList.remove('completed');
    }
}

// ===== FORUM INTERACTIONS =====
function likePost(btn) {
    const span = btn.querySelector('span');
    let count = parseInt(span.textContent);

    if (btn.classList.contains('liked')) {
        btn.classList.remove('liked');
        count--;
        btn.innerHTML = `<i class="far fa-heart"></i> <span>${count}</span>`;
    } else {
        btn.classList.add('liked');
        count++;
        btn.innerHTML = `<i class="fas fa-heart"></i> <span>${count}</span>`;
    }
}

function bookmarkPost(btn) {
    btn.classList.toggle('bookmarked');
    if (btn.classList.contains('bookmarked')) {
        btn.innerHTML = '<i class="fas fa-bookmark"></i>';
        showToast('Disimpan 🔖', 'Postingan telah disimpan', 'success');
    } else {
        btn.innerHTML = '<i class="far fa-bookmark"></i>';
    }
}

function openReply(btn) {
    const postContent = btn.closest('.post-content');
    const existing = postContent.querySelector('.reply-box');
    if (existing) {
        existing.remove();
        return;
    }

    const replyBox = document.createElement('div');
    replyBox.className = 'reply-box';
    replyBox.style.cssText = 'margin-top: 12px; display: flex; gap: 8px;';
    replyBox.innerHTML = `
        <input type="text" placeholder="Tulis balasan..." style="flex: 1; padding: 10px 14px; border: 2px solid #e8e8f0; border-radius: 25px; font-family: Poppins; font-size: 0.85rem; outline: none;">
        <button onclick="submitReply(this)" style="padding: 10px 18px; background: var(--gradient-primary); color: white; border: none; border-radius: 25px; cursor: pointer; font-family: Poppins; font-weight: 600; font-size: 0.8rem;">Kirim</button>
    `;
    postContent.appendChild(replyBox);
    replyBox.querySelector('input').focus();
}

function submitReply(btn) {
    const input = btn.previousElementSibling;
    const text = input.value.trim();
    if (!text) return;

    const replyBox = btn.closest('.reply-box');
    const reply = document.createElement('div');
    reply.style.cssText = 'margin-top: 8px; padding: 10px 14px; background: #f8f9ff; border-radius: 12px; font-size: 0.85rem;';
    reply.innerHTML = `<strong style="color: var(--primary);">Kamu:</strong> ${text}`;
    replyBox.parentNode.insertBefore(reply, replyBox);

    input.value = '';
    showToast('Balasan terkirim 💬', 'Balasan kamu telah diposting', 'success');
}

// ===== FILTER FORUM =====
function filterForum(category, el) {
    document.querySelectorAll('.category-list li').forEach(li => li.classList.remove('active'));
    if (el) el.classList.add('active');

    document.querySelectorAll('.forum-post').forEach(post => {
        if (category === 'all' || post.dataset.category === category) {
            post.style.display = 'flex';
        } else {
            post.style.display = 'none';
        }
    });
}

// ===== NEW POST MODAL =====
function openNewPost() {
    document.getElementById('newPostModal').classList.add('active');
}

function closeModal(id) {
    document.getElementById(id).classList.remove('active');
}

function submitNewPost(e) {
    e.preventDefault();

    const category = document.getElementById('postCategory').value;
    const title = document.getElementById('postTitle').value;
    const content = document.getElementById('postContent').value;

    if (!title || !content) {
        showToast('Error ❌', 'Mohon isi semua field', 'error');
        return;
    }

    const tagClass = category === 'programming' ? 'programming' :
                     category === 'math' ? 'math' :
                     category === 'design' ? 'design' : 'general';
    const tagLabel = category === 'programming' ? 'Programming' :
                     category === 'math' ? 'Matematika' :
                     category === 'design' ? 'Desain' : 'Umum';

    const newPost = document.createElement('div');
    newPost.className = 'forum-post';
    newPost.dataset.category = category;
    newPost.style.animation = 'fadeIn 0.5s ease';
    newPost.innerHTML = `
        <div class="post-avatar"><i class="fas fa-user"></i></div>
        <div class="post-content">
            <div class="post-meta">
                <h4>Kamu <span class="post-time">Baru saja</span></h4>
                <span class="post-tag ${tagClass}">${tagLabel}</span>
            </div>
            <h3 class="post-title">${title}</h3>
            <p class="post-excerpt">${content}</p>
            <div class="post-actions">
                <button class="post-action" onclick="likePost(this)"><i class="far fa-heart"></i> <span>0</span></button>
                <button class="post-action" onclick="openReply(this)"><i class="far fa-comment"></i> <span>0</span></button>
                <button class="post-action" onclick="bookmarkPost(this)"><i class="far fa-bookmark"></i></button>
            </div>
        </div>
    `;

    const forumPosts = document.getElementById('forumPosts');
    forumPosts.insertBefore(newPost, forumPosts.firstChild);

    // Clear form
    document.getElementById('postTitle').value = '';
    document.getElementById('postContent').value = '';

    closeModal('newPostModal');
    showToast('Postingan berhasil! 🎉', 'Postingan kamu telah dipublikasikan', 'success');
}

// ===== LOGIN =====
function handleLogin(e) {
    e.preventDefault();
    closeModal('loginModal');
    showPage('dashboard');
    showToast('Selamat datang! 👋', 'Kamu berhasil masuk ke akun', 'success');
}

// ===== FAQ =====
function toggleFaq(item) {
    const isActive = item.classList.contains('active');

    // Close all
    document.querySelectorAll('.faq-item').forEach(faq => {
        faq.classList.remove('active');
        faq.querySelector('.faq-answer').style.maxHeight = '0';
    });

    // Open clicked
    if (!isActive) {
        item.classList.add('active');
        const answer = item.querySelector('.faq-answer');
        answer.style.maxHeight = answer.scrollHeight + 'px';
    }
}

// ===== CONTACT FORM =====
function submitContact(e) {
    e.preventDefault();

    const name = document.getElementById('contactName').value;
    const email = document.getElementById('contactEmail').value;
    const subject = document.getElementById('contactSubject').value;
    const message = document.getElementById('contactMessage').value;

    if (!name || !email || !subject || !message) {
        showToast('Error ❌', 'Mohon isi semua field yang diperlukan', 'error');
        return;
    }

    // Simulate sending
    showToast('Pesan terkirim! 📧', `Terima kasih ${name}, kami akan segera merespons`, 'success');

    // Reset form
    e.target.reset();
}

// ===== TOAST NOTIFICATION =====
function showToast(title, message, type = 'success') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;

    const icon = type === 'success' ? 'fa-check-circle' :
                 type === 'error' ? 'fa-exclamation-circle' : 'fa-exclamation-triangle';

    toast.innerHTML = `
        <i class="fas ${icon}"></i>
        <div class="toast-message">
            <strong>${title}</strong>
            <span>${message}</span>
        </div>
        <button class="toast-close" onclick="this.parentElement.remove()"><i class="fas fa-times"></i></button>
    `;

    container.appendChild(toast);

    // Auto remove after 4 seconds
    setTimeout(() => {
        if (toast.parentElement) {
            toast.style.animation = 'slideInRight 0.3s ease reverse';
            setTimeout(() => toast.remove(), 300);
        }
    }, 4000);
}

// ===== PARTICLES =====
function createParticles() {
    const container = document.getElementById('particles');
    if (!container) return;

    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.width = (Math.random() * 6 + 2) + 'px';
        particle.style.height = particle.style.width;
        particle.style.animationDuration = (Math.random() * 10 + 8) + 's';
        particle.style.animationDelay = (Math.random() * 10) + 's';
        container.appendChild(particle);
    }
}

// ===== SCROLL EFFECTS =====
function handleScroll() {
    const navbar = document.getElementById('navbar');
    const backToTop = document.getElementById('backToTop');

    // Navbar shadow
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Back to top button
    if (window.scrollY > 400) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }
}

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===== CLOSE OVERLAYS ON CLICK OUTSIDE =====
document.addEventListener('click', (e) => {
    // Close search on overlay click
    if (searchOpen && e.target.id === 'searchOverlay') {
        closeSearch();
    }

    // Close notif panel on outside click
    if (notifOpen && !e.target.closest('.notif-panel') && !e.target.closest('.btn-notif')) {
        closeNotif();
    }

    // Close modals on overlay click
    if (e.target.classList.contains('modal-overlay')) {
        e.target.classList.remove('active');
    }
});

// ===== KEYBOARD SHORTCUTS =====
document.addEventListener('keydown', (e) => {
    // ESC to close overlays
    if (e.key === 'Escape') {
        closeSearch();
        closeNotif();
        document.querySelectorAll('.modal-overlay.active').forEach(m => m.classList.remove('active'));
    }

    // Ctrl+K for search
    if (e.ctrlKey && e.key === 'k') {
        e.preventDefault();
        toggleSearch();
    }
});

// ===== INITIALIZE =====
document.addEventListener('DOMContentLoaded', () => {
    // Create particles
    createParticles();

    // Animate counters
    setTimeout(animateCounters, 500);

    // Scroll listener
    window.addEventListener('scroll', handleScroll);

    // Initial course render
    renderCourses();

    // Welcome toast
    setTimeout(() => {
        showToast('Selamat Datang! 🎓', 'Jelajahi platform edukasi inklusif kami', 'success');
    }, 1500);

    console.log('%c🎓 EduInklusif - Platform Edukasi Inklusif', 'color: #4361ee; font-size: 20px; font-weight: bold;');
    console.log('%cDibuat dengan ❤️ untuk pendidikan Indonesia', 'color: #888; font-size: 12px;');
});
