const form = document.getElementById('formMensagem');
const mensagemSucesso = document.getElementById('mensagemSucesso');
const muralAvisos = document.getElementById('muralAvisos');

form.addEventListener('submit', function(e) {
    e.preventDefault();

    const tipo = document.getElementById('tipo').value;
    const assunto = document.getElementById('assunto').value;
    const mensagem = document.getElementById('mensagem').value;

    // Exibe mensagem de sucesso
    mensagemSucesso.style.display = 'block';

    // Oculta a mensagem após 5 segundos
    setTimeout(() => {
        mensagemSucesso.style.display = 'none';
    }, 5000);

    // Limpa o formulário
    form.reset();

    // Log da mensagem recebida (em produção, aqui seria enviado para um servidor)
    console.log('Mensagem recebida:', {
        tipo: tipo,
        assunto: assunto,
        mensagem: mensagem,
        data: new Date().toLocaleString('pt-BR')
    });

    // Aqui você pode adicionar código para enviar a mensagem para um servidor
    // Exemplo: fetch('/api/mensagens', { method: 'POST', body: JSON.stringify({...}) })
});