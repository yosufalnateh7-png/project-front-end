
const menuBtn = document.getElementById('menu-btn');
const sidebar = document.getElementById('sidebar');
const closeSidebar = document.getElementById('close-sidebar');

menuBtn.addEventListener('click', () => {
    sidebar.classList.add('active');
});

closeSidebar.addEventListener('click', () => {
    sidebar.classList.remove('active');
});


const loginOpen = document.getElementById('login-open');
const loginPopup = document.getElementById('login-popup');
const loginClose = document.getElementById('login-close');

loginOpen.addEventListener('click', () => {
    loginPopup.style.display = 'flex';
});

loginClose.addEventListener('click', () => {
    loginPopup.style.display = 'none';
});


window.addEventListener('click', (e) => {
    if (e.target === loginPopup) {
        loginPopup.style.display = 'none';
    }
});