document.addEventListener("DOMContentLoaded", () => {
    // Animación de entrada
    const card = document.querySelector('.content-card');
    card.classList.add('animate');

    // Botón de Modo Oscuro
    const btn = document.createElement('button');
    btn.innerHTML = localStorage.getItem('theme') === 'dark' ? '☀️' : '🌙';
    btn.style.cssText = `
        position: fixed; bottom: 30px; right: 30px;
        width: 60px; height: 60px; border-radius: 50%;
        border: none; background: #007a3d; color: white;
        cursor: pointer; font-size: 24px; z-index: 2000;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
    `;
    document.body.appendChild(btn);

    if(localStorage.getItem('theme') === 'dark') document.body.classList.add('dark-mode');

    btn.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        btn.innerHTML = isDark ? '☀️' : '🌙';
    });
});