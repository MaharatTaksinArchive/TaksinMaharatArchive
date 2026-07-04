// ===== VARIABLES =====
let currentPage = 'home';
let filteredBooks = booksData;

// ===== INITIALIZE APP =====
document.addEventListener('DOMContentLoaded', function() {
    console.log('✨ แอปพลิเคชันเริ่มโหลดเรียบร้อย');
    
    // Setup event listeners
    setupNavigation();
    setupMobileMenu();
    setupOPACFeatures();
    setupContactForm();
    setupFilterButtons();
    
    // Load initial content
    navigatePage('home');
    renderBooks(booksData);
    renderStories(storiesData);
    
    console.log('✅ การตั้งค่าเสร็จสิ้นแล้ว');
});

// ===== NAVIGATION =====
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const page = this.getAttribute('data-page');
            navigatePage(page);
            
            // Close mobile menu
            closeNavMenu();
        });
    });
}

function navigatePage(page) {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(p => p.classList.remove('active'));
    
    // Show selected page
    const selectedPage = document.getElementById(page);
    if (selectedPage) {
        selectedPage.classList.add('active');
        currentPage = page;
        
        // Update active nav link
        updateActiveNavLink(page);
        
        // Scroll to top
        window.scrollTo(0, 0);
        
        console.log(`📄 นำทางไปยัง: ${page}`);
    }
}

function updateActiveNavLink(page) {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-page') === page) {
            link.classList.add('active');
        }
    });
}

// ===== MOBILE MENU =====
function setupMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }
}

function closeNavMenu() {
    const navMenu = document.getElementById('navMenu');
    if (navMenu) {
        navMenu.classList.remove('active');
    }
}

// ===== BOOKS/OPAC FEATURES =====
function setupOPACFeatures() {
    console.log('📚 ตั้งค่าฟีเจอร์ห้องสมุดออนไลน์');
}

function renderBooks(books) {
    const booksGrid = document.getElementById('booksGrid');
    if (!booksGrid) return;
    
    booksGrid.innerHTML = '';
    
    if (books.length === 0) {
        booksGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #999; padding: 2rem;">😔 ไม่พบหนังสือที่ค้นหา</p>';
        return;
    }
    
    books.forEach(book => {
        const bookCard = document.createElement('div');
        bookCard.className = 'book-card';
        bookCard.innerHTML = `
            <div class="book-cover">
                📖
            </div>
            <div class="book-info">
                <div class="book-title">${book.title}</div>
                <div class="book-author">👤 ${book.author}</div>
                <div class="book-category">${categoryNames[book.category] || book.category}</div>
                <div class="book-status ${book.status === 'available' ? '' : 'unavailable'}">
                    ${book.status === 'available' ? '✅ พร้อมให้ยืม' : '❌ ยืมแล้ว'}
                </div>
                <button class="book-btn" onclick="handleBookAction('${book.id}', '${book.title}')">
                    ${book.status === 'available' ? '📤 ยืมหนังสือ' : '📋 รายการจอง'}
                </button>
            </div>
        `;
        booksGrid.appendChild(bookCard);
    });
    
    console.log(`✅ แสดงหนังสือ ${books.length} เล่ม`);
}

function searchBooks() {
    const searchInput = document.getElementById('searchInput');
    const query = searchInput.value.toLowerCase().trim();
    
    if (query === '') {
        filteredBooks = booksData;
    } else {
        filteredBooks = booksData.filter(book => 
            book.title.toLowerCase().includes(query) || 
            book.author.toLowerCase().includes(query) ||
            book.isbn.includes(query)
        );
    }
    
    renderBooks(filteredBooks);
    console.log(`🔍 ค้นหา: "${query}" - พบ ${filteredBooks.length} รายการ`);
}

// Real-time search as user types
const searchInput = document.getElementById('searchInput');
if (searchInput) {
    searchInput.addEventListener('keyup', searchBooks);
}

function setupFilterButtons() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active from all buttons
            filterButtons.forEach(b => b.classList.remove('active'));
            
            // Add active to clicked button
            this.classList.add('active');
            
            // Filter books
            const filter = this.getAttribute('data-filter');
            if (filter === 'all') {
                filteredBooks = booksData;
            } else {
                filteredBooks = booksData.filter(book => book.category === filter);
            }
            
            renderBooks(filteredBooks);
            console.log(`🏷️ กรองตามหมวดหมู่: ${filter}`);
        });
    });
}

function handleBookAction(bookId, bookTitle) {
    const book = booksData.find(b => b.id == bookId);
    if (book) {
        if (book.status === 'available') {
            alert(`✅ คุณขอยืมหนังสือ: "${bookTitle}"\n\nกรุณาติดต่อเจ้าหน้าที่ห้องสมุดเพื่อทำการยืม`);
            console.log(`📖 ขอยืมหนังสือ: ${bookTitle}`);
        } else {
            alert(`📋 คุณได้ลงทะเบียนการจองหนังสือ: "${bookTitle}"\n\nเราจะติดต่อคุณเมื่อหนังสือพร้อมให้ยืม`);
            console.log(`📋 จองหนังสือ: ${bookTitle}`);
        }
    }
}

// ===== STORIES SECTION =====
function renderStories(stories) {
    const storiesContainer = document.getElementById('storiesContainer');
    if (!storiesContainer) return;
    
    storiesContainer.innerHTML = '';
    
    stories.forEach(story => {
        const storyCard = document.createElement('div');
        storyCard.className = 'story-card';
        storyCard.innerHTML = `
            <h3 class="story-title">${story.title}</h3>
            <div class="story-date">📅 ${story.date}</div>
            <div class="story-content">${story.content}</div>
        `;
        storiesContainer.appendChild(storyCard);
    });
    
    console.log(`✅ แสดงเรื่องเล่า ${stories.length} เรื่อง`);
}

// ===== CONTACT FORM =====
function setupContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;
            
            // Validate
            if (!name || !email || !subject || !message) {
                alert('⚠️ กรุณากรอกข้อมูลให้ครบทุกช่อง');
                return;
            }
            
            // Store in localStorage (mock)
            const contactData = {
                name,
                email,
                subject,
                message,
                timestamp: new Date().toLocaleString('th-TH')
            };
            
            // Get existing messages from localStorage
            let messages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
            messages.push(contactData);
            localStorage.setItem('contactMessages', JSON.stringify(messages));
            
            // Show success message
            alert('✅ ส่งข้อความสำเร็จ!\n\nเราจะติดต่อกลับไปยังอีเมลของคุณเร็วที่สุด');
            
            // Clear form
            contactForm.reset();
            
            console.log('📧 ข้อความติดต่อถูกบันทึก:', contactData);
        });
    }
}

// ===== UTILITY FUNCTIONS =====
function formatDate(date) {
    return new Date(date).toLocaleDateString('th-TH', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// Log app info
console.log('%c🏛️ สมเด็จพระเจ้าตากสินมหาราช - ห้องสมุดออนไลน์ 🏛️', 'color: #7b2d8d; font-size: 16px; font-weight: bold;');
console.log('%cแอปพลิเคชันทำงานด้วย HTML5 + CSS3 + JavaScript Vanilla', 'color: #a855b5; font-size: 12px;');
console.log('%cเว็บไซต์นี้จัดทำโดยบรรณารักษ์ห้องสมุด เฉลิมราชกุมารี อำเภอเมืองตาก จังหวัดตาก', 'color: #d4a373; font-size: 12px;');
