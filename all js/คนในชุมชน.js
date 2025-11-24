document.addEventListener('DOMContentLoaded', () => { 
    
    // 1. เลือกองค์ประกอบ (ใช้ชื่อคลาสที่ถูกต้อง: .nav-links)
    const menuButton = document.querySelector('.hamburger-menu');
    const navMenu = document.querySelector('.nav-links'); 

    // 2. ตรวจสอบว่าหาองค์ประกอบเจอจริง ๆ ก่อนทำงาน
    if (menuButton && navMenu) {
        
        // 3. เพิ่ม Event Listener เมื่อปุ่มถูกคลิก
        menuButton.addEventListener('click', () => {
            
            // สลับคลาส 'mobile-menu-open' บนเมนูนำทาง (navMenu)
            navMenu.classList.toggle('mobile-menu-open');
            
            // สลับคลาส 'is-active' บนปุ่มแฮมเบอร์เกอร์ (เพื่อเปลี่ยนรูปทรง)
            menuButton.classList.toggle('is-active');
            
            console.log("Menu Toggled!");
        });
        
    } else {
        // แจ้งเตือนถ้าโค้ดหาปุ่มหรือเมนูไม่เจอ
        console.error("Error: Hamburger Menu or Nav Links not found. Check your HTML class names.");
    }
});