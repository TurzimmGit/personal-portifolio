// Open Burguer Menu Function

const burguerBtn = document.querySelector('.burguer-button');
const nav = document.querySelector('nav');

burguerBtn.addEventListener('click', () => {
    nav.classList.toggle('menu-open');
});

// Change Theme Function

const themeBtn = document.querySelector('.theme-btn');

themeBtn.addEventListener('click', () => {
    
    const isLight = document.documentElement.dataset.theme === 'light-theme';

    if (isLight) {
        document.documentElement.dataset.theme = '';
        localStorage.setItem('theme', 'dark-theme');
        return;
    }

    document.documentElement.dataset.theme = 'light-theme';
    localStorage.setItem('theme', 'light-theme');
});


// Save Current Theme in Local Storage - Comming 

const savedTheme = localStorage.getItem('theme');

if (savedTheme === 'light-theme') {
    document.documentElement.dataset.theme = 'light-theme';
}

