// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 移动端菜单切换
    const menuToggle = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    
    menuToggle.addEventListener('click', function() {
        mobileMenu.classList.toggle('hidden');
    });
    
    // 导航栏滚动效果
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('bg-white', 'shadow-md');
            navbar.classList.remove('bg-opacity-95');
        } else {
            navbar.classList.remove('shadow-md');
            navbar.classList.add('bg-opacity-95');
        }
    });
    
    // 淡入动画
    const fadeElements = document.querySelectorAll('.fade-in');
    
    const fadeInOnScroll = function() {
        fadeElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementTop < windowHeight - 100) {
                element.classList.add('active');
            }
        });
    };
    
    // 初始检查
    fadeInOnScroll();
    
    // 滚动时检查
    window.addEventListener('scroll', fadeInOnScroll);
    
    // 使用 GSAP 添加更复杂的动画
    if (typeof gsap !== 'undefined') {
        // 标题和简介动画
        gsap.from('section:first-of-type h1', {
            opacity: 0,
            y: 50,
            duration: 1,
            delay: 0.2
        });
        
        gsap.from('section:first-of-type .flex', {
            opacity: 0,
            y: 30,
            duration: 1,
            delay: 0.5
        });
        
        gsap.from('section:first-of-type p', {
            opacity: 0,
            y: 20,
            duration: 1,
            delay: 0.8
        });
        
        // 主要图片动画
        gsap.from('section:nth-of-type(2) img', {
            opacity: 0,
            scale: 0.9,
            duration: 1,
            delay: 1
        });
    }
});

// 图片查看器功能
function openImageViewer(imageUrl) {
    const viewer = document.getElementById('image-viewer');
    const viewerImage = document.getElementById('viewer-image');
    
    viewerImage.src = imageUrl;
    viewer.classList.add('active');
    document.body.style.overflow = 'hidden'; // 防止背景滚动
}

function closeImageViewer() {
    const viewer = document.getElementById('image-viewer');
    viewer.classList.remove('active');
    document.body.style.overflow = 'auto'; // 恢复背景滚动
}

// 点击图片查看器背景关闭
document.getElementById('image-viewer').addEventListener('click', function(e) {
    if (e.target === this) {
        closeImageViewer();
    }
});

// 按ESC键关闭图片查看器
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeImageViewer();
    }
});