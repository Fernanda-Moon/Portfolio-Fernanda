// Menu hamburguer para mobile
document.addEventListener('DOMContentLoaded', function() {
    const menuHamburguer = document.createElement('div');
    menuHamburguer.className = 'menu-hamburguer';
    menuHamburguer.innerHTML = '<span></span><span></span><span></span>';
    
    const header = document.querySelector('.cabecalho');
    const navMenu = document.querySelector('.cabecalho_menu');
    
    // Insere o menu hamburguer antes do menu
    header.insertBefore(menuHamburguer, navMenu);
    
    // Adiciona funcionalidade de toggle
    menuHamburguer.addEventListener('click', function() {
        this.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Fecha o menu ao clicar em um link (para mobile)
    const menuLinks = document.querySelectorAll('.cabecalho_menu_link');
    menuLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 768) {
                menuHamburguer.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    });
    
    // Ajusta layout com base no tamanho da tela
    function ajustarLayout() {
        if (window.innerWidth > 768) {
            menuHamburguer.classList.remove('active');
            navMenu.classList.remove('active');
        }
    }
    
    // Executa ao redimensionar a janela
    window.addEventListener('resize', ajustarLayout);
    
    // Inicializa
    ajustarLayout();
});