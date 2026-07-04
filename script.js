const perguntas = document.querySelectorAll('.faq-question');

perguntas.forEach((pergunta) => {
    pergunta.addEventListener('click', () => {
        const resposta = pergunta.nextElementSibling;
        const botao = pergunta.querySelector('.faq-toggle');
        const imagem = botao.querySelector('img');

        const estaAberto = resposta.classList.toggle('active');

        if (estaAberto){
            imagem.src = 'assets/images/icon-minus.svg';
        } else{
            imagem.src = 'assets/images/icon-plus.svg'
        }
    });
});