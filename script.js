const display = document.querySelector('.display input');
const botoes = document.querySelectorAll('.botoes button');
const conversoes = {
    '÷': '/',
    'x': '*'
}
botoes.forEach(function(botao) {
    botao.addEventListener('click', function() {

        if (botao.textContent === 'C') {
            display.value = '';
        }
        else if (botao.textContent === '⌫') {
            display.value = display.value.slice(0, -1);
        }
        else if (botao.textContent === '=') {
            if (display.value === '') {
                return
            }
            try {
            display.value = eval(display.value)
            }
            catch (e) {
                display.value = 'Erro'
            }
        }
        else {
            const valor = conversoes[botao.textContent] || botao.textContent
            display.value += valor
        }
    })
})