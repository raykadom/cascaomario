let mario = document.querySelector('.mario');
let cano = document.querySelector('.cano');
let nuvem = document.querySelector('.nuvem');
let telaFim = document.querySelector('.fim');
let botaoReiniciar = document.querySelector('.reiniciar');

console.log('=== PARADA 01===');
console.log('mario:', mario);
console.log('cano:', cano);
console.log('nuvem:', nuvem);
console.log('tela de fim:', telaFim);
console.log('botao:', botaoReiniciar);

function pular() {
    mario.classList.add('pular');

    setTimeout(function() {
        mario.classList.remove('pular');
    }, 500);
}

document.addEventListener('click', function() {
    console.log('tecla pressionada! chamando função pular');
    pular();
});
console.log('agora o jogo vai começar a verificar a colisão');
let loopDoJogo = setInterval(function() {

    let posicaoCano = cano.offsetLeft;
    let posicaoMario = +window.getComputedStyle(mario)
        .bottom.replace('px', '');

    console.log('cano:', posicaoCano, 'Mario:', posicaoMario);

    if (posicaoCano <= 100 && posicaoCano > 0 && posicaoMario < 60) {

        console.log('=== COLISÃO DETECTADA ===');
        cano.style.animation = 'none';
        cano.style.left = posicaoCano + 'px';

        mario.style.animation = 'none';
        mario.style.bottom = posicaoMario + 'px';

        mario.src='./img/game-over.png';
        mario.style.width='70px';
        telaFim.style.visibility='visible';
        clearInterval(loopDoJogo);
        
        
    }

}, 10);
function reiniciarJogo(){
    console.log('===reiniciando jogo')
    telaFim.style.visibility='hidden';
    cano.style.animation='mexerCano 1.5s infinite linear';
    cano.style.left='';
    mario.src='./img/mario.gif';
    mario.style.width='130px';
    mario.style.button='0px';
    mario.style.animation='';
    loopDoJogo= setInterval(function(){
        let posicaoCano=cano.offsetLeft;
        let posicaoMario= +window.getComputedStyle(mario).bottom.replace('px','')
        
        if(posicaoCano <= 100 && posicaoCano > 0 && posicaoCano < 60 ){
            console.log('=== COLISÃO DETECTADA ===');
        cano.style.animation = 'none';
        cano.style.left = posicaoCano + 'px';

        mario.style.animation = 'none';
        mario.style.bottom = posicaoMario + 'px';

        mario.src='./img/game-over.png';
        mario.style.width='70px';
        telaFim.style.visibility='visible';
        clearInterval(loopDoJogo);
        
        
        }
    
})
}

botaoReiniciar.addEventListener("click", function(){
    reiniciarJogo();
})