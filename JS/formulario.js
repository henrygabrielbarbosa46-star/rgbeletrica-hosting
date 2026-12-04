const containerForm = document.querySelector('.container-formulario');

if (containerForm) {
  const observerLampada = new IntersectionObserver(function(entradas) {
    entradas.forEach(function(entrada) {
      if (entrada.isIntersecting) {
        entrada.target.classList.add('acesa');
      }
    });
  });

  observerLampada.observe(containerForm);
}

const formOrcamento = document.getElementById('form-orcamento');
const btnEnviar = document.getElementById('btn-enviar');
const statusOrcamento = document.getElementById('status-orcamento');
const API_ORCAMENTO_URL = 'https://xg07lb4ofb.execute-api.us-east-2.amazonaws.com/orcamento';

const TEMPO_LIMITE_MS = 12000;          // tempo máximo de espera pela API
const ESPERA_APOS_SUCESSO_MS = 10000;   // botão bloqueado depois de um envio bem-sucedido

if (formOrcamento) {
  formOrcamento.addEventListener('submit', async function(event) {
    event.preventDefault();

    // Guarda: ignora envios enquanto o botão estiver bloqueado
    if (btnEnviar.disabled) {
      return;
    }

    // Validação nativa do navegador antes de chamar a API
    if (!formOrcamento.checkValidity()) {
      formOrcamento.reportValidity();
      return;
    }

    const payload = {
      nome: formOrcamento.nome.value.trim(),
      email: formOrcamento.email.value.trim(),
      telefone: formOrcamento.telefone.value.trim(),
      mensagem: formOrcamento.mensagem.value.trim(),
      campo_interno_x: formOrcamento.campo_interno_x.value
    };

    // Bloqueia cliques duplicados durante o envio
    btnEnviar.disabled = true;
    const textoOriginal = btnEnviar.textContent;
    btnEnviar.textContent = 'ENVIANDO...';
    statusOrcamento.textContent = '';

    // Quanto tempo o botão fica bloqueado depois da resposta (0 = reativa na hora)
    let esperaReativar = 0;

    // Tempo limite da requisição
    const controller = new AbortController();
    const timeoutId = setTimeout(function() {
      controller.abort();
    }, TEMPO_LIMITE_MS);

    try {
      const resposta = await fetch(API_ORCAMENTO_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload),
        signal: controller.signal
      });

      const dados = await resposta.json().catch(() => ({}));

      if (resposta.ok && dados.ok) {
        statusOrcamento.style.color = '#16a34a';
        statusOrcamento.textContent = dados.message || 'Orçamento enviado com sucesso! Em breve entraremos em contato.';
        formOrcamento.reset();
        btnEnviar.textContent = 'ENVIADO';
        esperaReativar = ESPERA_APOS_SUCESSO_MS;
      } else if (resposta.status === 429) {
        statusOrcamento.style.color = '#dc2626';
        statusOrcamento.textContent = 'Muitas tentativas seguidas. Aguarde alguns segundos e tente novamente.';
      } else {
        statusOrcamento.style.color = '#dc2626';
        statusOrcamento.textContent = dados.message || 'Não foi possível enviar. Verifique os dados e tente novamente.';
      }
    } catch (erro) {
      statusOrcamento.style.color = '#dc2626';
      if (erro.name === 'AbortError') {
        statusOrcamento.textContent = 'O envio demorou demais. Tente novamente ou chame no WhatsApp.';
      } else {
        statusOrcamento.textContent = 'Erro de conexão ao enviar o orçamento. Tente novamente ou chame no WhatsApp.';
      }
    } finally {
      clearTimeout(timeoutId);
      setTimeout(function() {
        btnEnviar.disabled = false;
        btnEnviar.textContent = textoOriginal;
      }, esperaReativar);
    }
  });
}
