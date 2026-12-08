const links = document.querySelectorAll('nav a');

links.forEach(link => {
    link.addEventListener('click', () => {
        document.querySelectorAll('nav a').forEach(item => item.classList.remove('ativo'));
        link.classList.add('ativo');
    });
});
