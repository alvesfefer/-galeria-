// Interatividade: clicar muda a cor de fundo e adiciona um pequeno efeito
document.querySelectorAll('.image').forEach(image => {
    image.addEventListener('click', () => {
        image.classList.toggle('clicked');
    });
});
