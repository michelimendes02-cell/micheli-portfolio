// ===== VALIDAÇÃO DO FORMULÁRIO DE CONTATO =====
// Este script será usado na página contato.html

document.addEventListener('DOMContentLoaded', function() {
    // Pega o formulário (se existir)
    const formulario = document.getElementById('formulario-contato');
    
    if (formulario) {
        formulario.addEventListener('submit', function(e) {
            e.preventDefault(); // Impede o envio padrão do formulário

            // Pega os valores dos campos
            const nome = document.getElementById('nome').value.trim();
            const email = document.getElementById('email').value.trim();
            const mensagem = document.getElementById('mensagem').value.trim();

            // Validação 1: Verifica se os campos estão preenchidos
            if (nome === '' || email === '' || mensagem === '') {
                alert('❌ Por favor, preencha todos os campos!');
                return;
            }

            // Validação 2: Verifica se o nome tem pelo menos 3 caracteres
            if (nome.length < 3) {
                alert('❌ O nome deve ter pelo menos 3 caracteres!');
                return;
            }

            // Validação 3: Verifica se o e-mail é válido
            const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!regexEmail.test(email)) {
                alert('❌ Por favor, insira um e-mail válido!');
                return;
            }

            // Validação 4: Verifica se a mensagem tem pelo menos 10 caracteres
            if (mensagem.length < 10) {
                alert('❌ A mensagem deve ter pelo menos 10 caracteres!');
                return;
            }

            // Se passou em todas as validações, simula o envio
            alert('✅ Mensagem enviada com sucesso! Obrigado por entrar em contato.');
            
            // Limpa os campos do formulário
            formulario.reset();
        });
    }
});