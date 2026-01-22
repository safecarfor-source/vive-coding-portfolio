// 모바일 메뉴 토글
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navList = document.querySelector('.nav-list');

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        navList.classList.toggle('active');
        mobileMenuToggle.classList.toggle('active');
    });
}

// 메뉴 항목 클릭 시 모바일 메뉴 닫기
const navLinks = document.querySelectorAll('.nav-list a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navList.classList.remove('active');
        mobileMenuToggle.classList.remove('active');
    });
});

// 외부 클릭 시 모바일 메뉴 닫기
document.addEventListener('click', (e) => {
    if (!navList.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
        navList.classList.remove('active');
        mobileMenuToggle.classList.remove('active');
    }
});

// 드롭다운 메뉴 호버 효과 (데스크톱)
const dropdowns = document.querySelectorAll('.dropdown');
dropdowns.forEach(dropdown => {
    const arrow = dropdown.querySelector('.arrow');
    
    dropdown.addEventListener('mouseenter', () => {
        if (arrow) {
            arrow.style.transform = 'rotate(180deg)';
        }
    });
    
    dropdown.addEventListener('mouseleave', () => {
        if (arrow) {
            arrow.style.transform = 'rotate(0deg)';
        }
    });
});

// 채팅 아이콘 클릭 이벤트
const chatIcon = document.querySelector('.chat-icon');
if (chatIcon) {
    chatIcon.addEventListener('click', () => {
        // 문의하기 기능 구현 (예: 모달 열기, 링크 이동 등)
        alert('문의하기 기능을 구현해주세요.');
        // 또는 window.location.href = '#contact';
    });
}

// 스크롤 시 헤더 스타일 변경 (선택사항)
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.3)';
    } else {
        header.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
});

// 부드러운 스크롤 (선택사항)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
