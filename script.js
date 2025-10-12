// Interatividade para galeria de imagens
document.querySelectorAll('.galeria-img').forEach(img => {
    img.addEventListener('click', () => {
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.style.display = 'flex';
        modal.style.alignItems = 'center';
        modal.style.justifyContent = 'center';
        modal.style.position = 'fixed';
        modal.style.top = 0;
        modal.style.left = 0;
        modal.style.width = '100vw';
        modal.style.height = '100vh';
        modal.style.background = 'rgba(0,0,0,0.7)';
        modal.style.zIndex = 9999;
        const imgZoom = document.createElement('img');
        imgZoom.src = img.src;
        imgZoom.alt = img.alt;
        imgZoom.style.maxWidth = '80vw';
        imgZoom.style.maxHeight = '80vh';
        imgZoom.style.borderRadius = '16px';
        imgZoom.style.boxShadow = '0 4px 24px rgba(60,60,120,0.18)';
        modal.appendChild(imgZoom);
        modal.onclick = () => modal.remove();
        document.body.appendChild(modal);
    });
});

// Depoimentos: animação simples ao exibir
document.querySelectorAll('.depoimento').forEach(dep => {
    dep.style.opacity = 0;
    dep.style.transform = 'translateY(20px)';
});
window.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.depoimento').forEach((dep, i) => {
        setTimeout(() => {
            dep.style.transition = 'opacity 0.7s, transform 0.7s';
            dep.style.opacity = 1;
            dep.style.transform = 'translateY(0)';
        }, 400 + i * 300);
    });
});
document.addEventListener('DOMContentLoaded', () => {
        // 1. Mudar Cor dos cards para tons sóbrios e elegantes
        const btnMudaCor = document.getElementById('btnMudaCor');
        const btnCorOriginal = document.getElementById('btnCorOriginal');
        const coresElegantes = ['#f5f5f7', '#232946', '#1a202c', '#e5e7eb', '#111827'];
        let corAtual = 0;
        function setCardsBg(color) {
            document.querySelectorAll('.card').forEach(card => {
                card.style.background = color;
                card.style.color = (color === '#232946' || color === '#1a202c' || color === '#111827') ? '#f5f5f7' : '#232946';
                card.style.boxShadow = '0 4px 18px rgba(40,40,60,0.10)';
            });
        }
        function restoreCardsBg() {
            document.querySelectorAll('.card').forEach(card => {
                card.style.background = '';
                card.style.color = '';
                card.style.boxShadow = '';
            });
        }
        btnMudaCor.addEventListener('click', () => {
            setCardsBg(coresElegantes[corAtual]);
            corAtual = (corAtual + 1) % coresElegantes.length;
        });
        btnCorOriginal.addEventListener('click', () => {
            restoreCardsBg();
        });

    // 2. Calculadora Simples com histórico
    const btnCalcular = document.getElementById('btnCalcular');
    const historicoCalc = document.createElement('ul');
    historicoCalc.id = 'historicoCalc';
    document.getElementById('resultadoCalc').after(historicoCalc);
    btnCalcular.addEventListener('click', () => {
        const num1 = parseFloat(document.getElementById('num1').value);
        const num2 = parseFloat(document.getElementById('num2').value);
        const operador = document.getElementById('operador').value;
        let resultado;
        if (isNaN(num1) || isNaN(num2)) {
            resultado = 'Inválido';
        } else {
            switch (operador) {
                case '+': resultado = num1 + num2; break;
                case '-': resultado = num1 - num2; break;
                case '*': resultado = num1 * num2; break;
                case '/': resultado = num2 !== 0 ? num1 / num2 : 'Divisão por zero'; break;
            }
        }
        document.getElementById('resultadoCalc').textContent = resultado;
        // Adiciona ao histórico
        const item = document.createElement('li');
        item.textContent = `${num1} ${operador} ${num2} = ${resultado}`;
        historicoCalc.appendChild(item);
        if (historicoCalc.children.length > 5) historicoCalc.removeChild(historicoCalc.firstChild);
    });

    // 3. Relógio Digital com cor visível
    const relogioEl = document.getElementById('relogio');
    setInterval(() => {
        const agora = new Date();
        relogioEl.textContent = agora.toLocaleTimeString('pt-BR') + ' - ' + agora.toLocaleDateString('pt-BR');
        relogioEl.style.color = '#232946';
        relogioEl.style.background = 'rgba(255,255,255,0.7)';
        relogioEl.style.padding = '8px 18px';
        relogioEl.style.borderRadius = '12px';
        relogioEl.style.fontWeight = 'bold';
    }, 1000);

    // 4. Lista de Tarefas com edição inline e prioridade
    const btnAdicionarTarefa = document.getElementById('btnAdicionarTarefa');
    const inputTarefa = document.getElementById('inputTarefa');
    const listaTarefas = document.getElementById('listaTarefas');
    btnAdicionarTarefa.addEventListener('click', () => {
        const textoTarefa = inputTarefa.value.trim();
        if (textoTarefa !== '') {
            const itemLista = document.createElement('li');
            itemLista.textContent = textoTarefa;
            itemLista.dataset.text = textoTarefa;

            // Prioridade
            const selectPrioridade = document.createElement('select');
            selectPrioridade.innerHTML = '<option>Normal</option><option>Alta</option><option>Baixa</option>';
            selectPrioridade.className = 'prioridade-tarefa';
            itemLista.appendChild(selectPrioridade);

            // Editar tarefa
            const btnEditar = document.createElement('button');
            btnEditar.textContent = 'Editar';
            btnEditar.className = 'editar-tarefa';
            btnEditar.onclick = () => {
                const novoTexto = prompt('Editar tarefa:', itemLista.dataset.text);
                if (novoTexto) {
                    itemLista.firstChild.textContent = novoTexto;
                    itemLista.dataset.text = novoTexto;
                    salvarTarefas();
                }
            };
            itemLista.appendChild(btnEditar);

            // Remover tarefa
            const btnRemover = document.createElement('button');
            btnRemover.textContent = 'Remover';
            btnRemover.className = 'remover-tarefa';
            btnRemover.onclick = () => { itemLista.remove(); salvarTarefas(); atualizarTotalTarefas(); };
            itemLista.appendChild(btnRemover);

            listaTarefas.appendChild(itemLista);
            inputTarefa.value = '';
            salvarTarefas();
            atualizarTotalTarefas();
            itemLista.style.background = '#e5e7eb';
            setTimeout(() => { itemLista.style.background = ''; }, 500);
            toast('Tarefa adicionada!');
        }
    });

    // Filtro de tarefas por prioridade
    const filtroPrioridade = document.createElement('select');
    filtroPrioridade.innerHTML = '<option value="">Todas Prioridades</option><option value="Alta">Alta</option><option value="Normal">Normal</option><option value="Baixa">Baixa</option>';
    filtroPrioridade.style.marginLeft = '10px';
    btnAdicionarTarefa.after(filtroPrioridade);
    filtroPrioridade.addEventListener('change', () => {
        Array.from(listaTarefas.children).forEach(li => {
            const prioridade = li.querySelector('.prioridade-tarefa')?.value;
            li.style.display = !filtroPrioridade.value || prioridade === filtroPrioridade.value ? '' : 'none';
        });
    });
            // Filtro de tarefas por status (pendentes/concluídas/todas)
            const filtroTarefas = document.getElementById('filtroTarefas');
            if(filtroTarefas){
                filtroTarefas.addEventListener('change', aplicarFiltroTarefas);
            }

            function aplicarFiltroTarefas(){
                const valor = filtroTarefas ? filtroTarefas.value : 'todas';
                Array.from(listaTarefas.children).forEach(li => {
                    if(valor === 'todas'){
                        li.style.display = '';
                    }else if(valor === 'pendentes'){
                        li.style.display = li.classList.contains('concluida') ? 'none' : '';
                    }else if(valor === 'concluidas'){
                        li.style.display = li.classList.contains('concluida') ? '' : 'none';
                    }
                });
            }

    // Atualizar total de tarefas
    function atualizarTotalTarefas() {
        const total = listaTarefas.querySelectorAll('li').length;
        const totalEl = document.getElementById('totalTarefas');
        if (totalEl) totalEl.textContent = total;
    }

    // Marcar tarefa como concluída ao clicar
    listaTarefas.addEventListener('click', (e) => {
        if (e.target.tagName === 'LI') {
            e.target.classList.toggle('concluida');
            atualizarTotalTarefas();
                aplicarFiltroTarefas();
            }
    });

    // 5. Ocultar/Mostrar Elemento com fade
    const btnToggleVisibilidade = document.getElementById('btnToggleVisibilidade');
    const imagemToggle = document.getElementById('imagemToggle');
    btnToggleVisibilidade.addEventListener('click', () => {
        imagemToggle.style.transition = 'opacity 0.5s';
        if (imagemToggle.classList.contains('hidden')) {
            imagemToggle.classList.remove('hidden');
            imagemToggle.style.opacity = 1;
        } else {
            imagemToggle.style.opacity = 0;
            setTimeout(() => imagemToggle.classList.add('hidden'), 500);
        }
    });

    // 6. Consumir API (JSONPlaceholder) + busca de posts
    const btnBuscarDados = document.querySelector('#extras .feature #btnBuscarDados');
    const dadosApiEl = document.querySelector('#extras .feature #dadosApi');
    if (btnBuscarDados && dadosApiEl) {
      btnBuscarDados.addEventListener('click', async () => {
        dadosApiEl.textContent = 'Carregando...';
        try {
            const userId = Math.floor(Math.random() * 10) + 1;
            const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);
            const data = await response.json();
            dadosApiEl.innerHTML = `<strong>Nome:</strong> ${data.name}<br><strong>Email:</strong> ${data.email}<br><strong>Cidade:</strong> ${data.address.city}`;
            // Buscar posts do usuário
            const postsResp = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`);
            const posts = await postsResp.json();
            const postsList = posts.slice(0, 3).map(p => `<li>${p.title}</li>`).join('');
            dadosApiEl.innerHTML += `<br><strong>Posts:</strong><ul>${postsList}</ul>`;
        } catch (error) {
            dadosApiEl.textContent = 'Falha ao buscar dados.';
        }
      });
    }

    // 7. Janela Modal com formulário de feedback
    const modal = document.getElementById('meuModal');
    const btnAbrirModalUtil = document.querySelector('#utilidades .feature #btnAbrirModal');
    const btnAbrirModalExtras = document.querySelector('#extras .feature #btnAbrirModal');
    const spanFechar = document.querySelector('.fechar-modal');
    if(btnAbrirModalUtil) btnAbrirModalUtil.onclick = () => modal.style.display = 'block';
    if(btnAbrirModalExtras) btnAbrirModalExtras.onclick = () => modal.style.display = 'block';
    spanFechar.onclick = () => modal.style.display = 'none';
    window.onclick = (event) => {
        if (event.target == modal) {
            modal.style.display = 'none';
        }
    };
    // Adiciona formulário de feedback ao modal (apenas uma vez)
    if(!document.getElementById('inputFeedback')){
      const formFeedback = document.createElement('form');
      formFeedback.innerHTML = `
          <label>Feedback: <input type="text" id="inputFeedback" maxlength="100"></label>
          <button type="submit">Enviar</button>
      `;
      modal.appendChild(formFeedback);
      formFeedback.onsubmit = (e) => {
          e.preventDefault();
          toast('Obrigado pelo feedback!');
          modal.style.display = 'none';
      };
    }

        // 8. Contador de Caracteres com barra de progresso
        // Utilidades
        const textoContadorUtil = document.querySelector('#utilidades .feature #textoContador');
        const contadorElUtil = document.querySelector('#utilidades .feature #contador');
        if(textoContadorUtil && contadorElUtil){
            const barraUtil = document.createElement('progress');
            barraUtil.max = textoContadorUtil.getAttribute('maxlength');
            barraUtil.value = 0;
            contadorElUtil.after(barraUtil);
            textoContadorUtil.addEventListener('input', () => {
                    const restantes = barraUtil.max - textoContadorUtil.value.length;
                    contadorElUtil.textContent = restantes;
                    barraUtil.value = textoContadorUtil.value.length;
            });
        }
        // Extras
        const textoContadorExtras = document.querySelector('#extras .feature #textoContador');
        const contadorElExtras = document.querySelector('#extras .feature #contador');
        if(textoContadorExtras && contadorElExtras){
            const barraExtras = document.createElement('progress');
            barraExtras.max = textoContadorExtras.getAttribute('maxlength');
            barraExtras.value = 0;
            contadorElExtras.after(barraExtras);
            textoContadorExtras.addEventListener('input', () => {
                    const restantes = barraExtras.max - textoContadorExtras.value.length;
                    contadorElExtras.textContent = restantes;
                    barraExtras.value = textoContadorExtras.value.length;
            });
        }

    // 9. Scroll Suave + botão para voltar ao topo
    document.querySelectorAll('a.link-scroll').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const href = this.getAttribute('href');
            const alvo = document.querySelector(href);
            if(alvo){
                alvo.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
    const btnTopo = document.createElement('button');
    btnTopo.textContent = 'Voltar ao topo';
    btnTopo.style.position = 'fixed';
    btnTopo.style.bottom = '10px';
    btnTopo.style.right = '10px';
    btnTopo.style.display = 'none';
    btnTopo.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
    document.body.appendChild(btnTopo);
    window.addEventListener('scroll', () => {
        btnTopo.style.display = window.scrollY > 200 ? '' : 'none';
    });

    // 10. Alternar Tema (Claro/Escuro) + salvar preferência
    const btnToggleTema = document.getElementById('btnToggleTema');
    btnToggleTema.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDarkMode = document.body.classList.contains('dark-mode');
        btnToggleTema.textContent = isDarkMode ? 'Ativar Modo Claro' : 'Ativar Modo Escuro';
        localStorage.setItem('projeto_theme_v1', isDarkMode ? 'dark' : 'light');
        toast('Tema alterado!');
    });

    // Carregar estado inicial
    carregarTema();
    carregarTarefas();
    atualizarTotalTarefas();

    // Quiz Interativo com pontuação
    let quizScore = 0;
    function quizHandler(btn, respostaCorreta, feedbackId) {
        btn.addEventListener('click', () => {
            const feedback = document.getElementById(feedbackId);
            if (btn.dataset.resposta === respostaCorreta) {
                feedback.textContent = 'Resposta correta!';
                feedback.style.color = 'green';
                quizScore++;
            } else {
                feedback.textContent = 'Resposta incorreta.';
                feedback.style.color = 'red';
            }
            document.getElementById('quizScore').textContent = `Pontuação: ${quizScore}`;
        });
    }
    // Pergunta 1
    const quizBtns1 = document.querySelectorAll('.feature:nth-of-type(1) .quiz-btn');
    quizBtns1.forEach(btn => quizHandler(btn, 'css', 'feedback1'));
    // Pergunta 2
    const quizBtns2 = document.querySelectorAll('.feature:nth-of-type(2) .quiz-btn');
    quizBtns2.forEach(btn => quizHandler(btn, 'a', 'feedback2'));
    // Exibe pontuação
    const scoreEl = document.createElement('div');
    scoreEl.id = 'quizScore';
    scoreEl.textContent = 'Pontuação: 0';
    document.querySelector('.feature:nth-of-type(2)').appendChild(scoreEl);

    // Notificação toast global
    function toast(msg, duracao = 2000) {
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = msg;
        toast.style.position = 'fixed';
        toast.style.bottom = '20px';
        toast.style.right = '20px';
        toast.style.background = 'rgba(0,0,0,0.8)';
        toast.style.color = 'white';
        toast.style.padding = '10px 16px';
        toast.style.borderRadius = '6px';
        toast.style.zIndex = 9999;
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), duracao);
    }

    // Atalhos de teclado para quiz e adicionar tarefa
    document.addEventListener('keydown', (e) => {
        if (e.altKey && e.key === '1') quizBtns1[0].click();
        if (e.altKey && e.key === '2') quizBtns2[0].click();
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') btnAdicionarTarefa.click();
        if (e.key === 'Escape') {
            const dadosApi = document.getElementById('dadosApi');
            if (dadosApi) dadosApi.textContent = '';
        }
    });

    // Animação ao adicionar tarefa
    listaTarefas.addEventListener('DOMNodeInserted', (e) => {
        if (e.target.tagName === 'LI') {
            e.target.style.transition = 'background 0.4s';
            e.target.style.background = '#e5e7eb';
            setTimeout(() => { e.target.style.background = ''; }, 400);
        }
    });

    // CRIATIVO: Adiciona um easter egg - digite "surpresa" no campo de tarefa para um efeito especial!
    inputTarefa.addEventListener('input', () => {
        // Removido easter egg colorido para manter elegância
    });

    // CRIATIVO: Adiciona um contador de cliques no botão "Adicionar Tarefa"
    let contadorCliques = 0;
    btnAdicionarTarefa.addEventListener('click', () => {
        contadorCliques++;
        if (contadorCliques === 10) {
            toast('Você já adicionou 10 tarefas! Produtividade máxima!', 2500);
        }
    });

    // CRIATIVO: Adiciona um modo "confete" ao alternar o tema
    btnToggleTema.addEventListener('dblclick', () => {
        // Removido modo confete para visual elegante
    });
});

// --- Extras: persistência e utilitários ---
const STORAGE_TASKS_KEY = 'projeto_tasks_v1';
const STORAGE_THEME_KEY = 'projeto_theme_v1';
// Função para salvar tarefas no localStorage
function salvarTarefas() {
    const listaTarefas = document.getElementById('listaTarefas');
    if (!listaTarefas) return;
    const tarefas = Array.from(listaTarefas.querySelectorAll('li')).map(li => li.dataset.text || li.firstChild.textContent);
    localStorage.setItem(STORAGE_TASKS_KEY, JSON.stringify(tarefas));
}
// Função para carregar tarefas do localStorage
function carregarTarefas() {
    const listaTarefas = document.getElementById('listaTarefas');
    if (!listaTarefas) return;
    const raw = localStorage.getItem(STORAGE_TASKS_KEY);
    if (!raw) return;
    try {
        const tarefas = JSON.parse(raw);
        tarefas.forEach(t => {
            const item = document.createElement('li');
            item.textContent = t;
            item.dataset.text = t;
            const btn = document.createElement('button');
            btn.textContent = 'Remover';
            btn.className = 'remover-tarefa';
            btn.onclick = () => { item.remove(); salvarTarefas(); };
            item.appendChild(btn);
            listaTarefas.appendChild(item);
        });
    } catch(e) { console.error('Erro ao carregar tarefas', e); }
}
// Funções de tema persistente
function carregarTema() {
    const theme = localStorage.getItem(STORAGE_THEME_KEY);
    if (theme === 'dark') {
        document.body.classList.add('dark-mode');
        const btn = document.getElementById('btnToggleTema');
        if (btn) btn.textContent = 'Ativar Modo Claro';
    } else {
        document.body.classList.remove('dark-mode');
        const btn = document.getElementById('btnToggleTema');
        if (btn) btn.textContent = 'Ativar Modo Escuro';
    }
}
// Atalhos de teclado: Adicionar tarefa com Ctrl+Enter, limpar API com Esc
document.addEventListener('keydown', (e) => {
    const inputTarefa = document.getElementById('inputTarefa');
    if (!inputTarefa) return;
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        document.getElementById('btnAdicionarTarefa').click();
    }
    if (e.key === 'Escape') {
        const dadosApi = document.getElementById('dadosApi');
        if (dadosApi) dadosApi.textContent = '';
    }
});
// Busca / filtro simples de tarefas por prefixo
function filtrarTarefas(prefixo) {
    const listaTarefas = document.getElementById('listaTarefas');
    if (!listaTarefas) return;
    Array.from(listaTarefas.querySelectorAll('li')).forEach(li => {
        const txt = (li.dataset.text || li.textContent).toLowerCase();
        li.style.display = txt.includes(prefixo.toLowerCase()) ? '' : 'none';
    });
}
// Exportar tarefas como JSON para download
function exportarTarefas() {
    const raw = localStorage.getItem(STORAGE_TASKS_KEY) || '[]';
    const blob = new Blob([raw], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'tarefas.json';
    a.click();
    URL.revokeObjectURL(url);
}
// Importar tarefas via input (aceita JSON)
function importarTarefas(jsonString) {
    try {
        const arr = JSON.parse(jsonString);
        if (!Array.isArray(arr)) return;
        const listaTarefas = document.getElementById('listaTarefas');
        if (!listaTarefas) return;
        listaTarefas.innerHTML = '';
        arr.forEach(t => {
            const item = document.createElement('li');
            item.textContent = t;
            item.dataset.text = t;
            const btn = document.createElement('button');
            btn.textContent = 'Remover';
            btn.className = 'remover-tarefa';
            btn.onclick = () => { item.remove(); salvarTarefas(); };
            item.appendChild(btn);
            listaTarefas.appendChild(item);
        });
        salvarTarefas();
    } catch (e) {
        console.error('JSON inválido', e);
    }
}
// Função utilitária: criar uma notificação temporária na página
function toast(mensagem, duracao = 2000) {
    let el = document.createElement('div');
    el.textContent = mensagem;
    el.style.position = 'fixed';
    el.style.bottom = '20px';
    el.style.right = '20px';
    el.style.padding = '10px 14px';
    el.style.background = 'rgba(0,0,0,0.75)';
    el.style.color = 'white';
    el.style.borderRadius = '6px';
    el.style.zIndex = 9999;
    document.body.appendChild(el);
    setTimeout(() => { el.remove(); }, duracao);
}
// Inicialização adicional: criar controles extras dinamicamente (botões de export/import/filtro)
(function criarControlesExtras() {
    const main = document.querySelector('main');
    if (!main) return;
    const container = document.createElement('section');
    container.className = 'card';
    container.innerHTML = `
        <h2>Controles Extras</h2>
        <div class="feature">
            <button id="btnExportarTarefas">Exportar Tarefas</button>
            <button id="btnImportarTarefas">Importar Tarefas (prompt)</button>
            <button id="btnFiltrarTarefas">Filtrar Tarefas</button>
            <button id="btnClearTasks">Limpar Tarefas</button>
        </div>
    `;
    main.appendChild(container);
    document.getElementById('btnExportarTarefas').onclick = () => { exportarTarefas(); toast('Exportado'); };
    document.getElementById('btnImportarTarefas').onclick = () => {
        const json = prompt('Cole o JSON de tarefas aqui:');
        if (json) importarTarefas(json);
    };
    document.getElementById('btnFiltrarTarefas').onclick = () => {
        const q = prompt('Digite texto para filtrar (deixe vazio para mostrar tudo):') || '';
        if (!q) {
            filtrarTarefas('');
            return;
        }
        filtrarTarefas(q);
    };
    document.getElementById('btnClearTasks').onclick = () => {
        if (confirm('Remover todas as tarefas?')) {
            const lista = document.getElementById('listaTarefas');
            if (lista) lista.innerHTML = '';
            salvarTarefas();
        }
    };
})();
