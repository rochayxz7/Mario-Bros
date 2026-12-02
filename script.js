// FORMULÁRIO

const formulario = document.querySelector('.formulario');
const mascara = document.querySelector('.mascara-formulario');
const campoServico = document.querySelector('#servico-selecionado');

function mostrarForm(servico = "") {

    formulario.style.left = "50%";

    mascara.style.visibility = "visible";
    mascara.style.opacity = "1";

    if (campoServico) {
        campoServico.value = servico;
    }
}

function esconderForm() {

    formulario.style.left = "-100%";

    mascara.style.opacity = "0";
    mascara.style.visibility = "hidden";
}


// PERGUNTAS FREQUENTES

const perguntas = document.querySelectorAll('.pergunta');

perguntas.forEach(pergunta => {

    pergunta.setAttribute('aria-expanded', 'false');

    pergunta.addEventListener('click', () => {

        const item = pergunta.parentElement;
        const resposta = item.querySelector('.resposta');
        const estavaAberto = item.classList.contains('ativo');

        document.querySelectorAll('.item-faq').forEach(faq => {

            faq.classList.remove('ativo');

            faq.querySelector('.resposta').style.maxHeight = null;

            faq.querySelector('.pergunta')
                .setAttribute('aria-expanded', 'false');

        });

        if (!estavaAberto) {

            item.classList.add('ativo');

            resposta.style.maxHeight =
                resposta.scrollHeight + 'px';

            pergunta.setAttribute('aria-expanded', 'true');

        }

    });

});


// ENVIO DO FORMULÁRIO

if (formulario) {

    formulario.addEventListener('submit', async function (event) {

        event.preventDefault();

        const botao = formulario.querySelector('button[type="submit"]');
        const dados = new FormData(formulario);

        botao.disabled = true;
        botao.textContent = "Enviando...";

        try {

            const resposta = await fetch(formulario.action, {

                method: "POST",

                body: dados,

                headers: {
                    "Accept": "application/json"
                }

            });

            if (resposta.ok) {

                formulario.reset();

                window.location.href = "obrigado.html";

            } else {

                alert("Não foi possível enviar. Tente novamente.");

            }

        } catch (erro) {

            alert("Erro de conexão. Verifique sua internet.");

        } finally {

            botao.disabled = false;
            botao.textContent = "Solicitar orçamento";

        }

    });

}