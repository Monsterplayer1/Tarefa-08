# Tarefa-08
# Projeto Interativo Web

Este projeto é uma aplicação web interativa que reúne diversas funcionalidades modernas de front-end, incluindo galeria de imagens, calculadora, lista de tarefas com persistência, quiz interativo, manipulação de temas, integração com APIs externas e muito mais. O objetivo principal é demonstrar a utilização de JavaScript puro (Vanilla JS) para criar interfaces dinâmicas e interativas.

---

## Funcionalidades do Projeto

### 1. Galeria de Imagens com Zoom
- Ao clicar em qualquer imagem da galeria, é aberto um **modal** centralizado exibindo a imagem em tamanho ampliado.
- O modal ocupa a tela inteira, com fundo semi-transparente.
- Clicar fora da imagem ou no modal fecha automaticamente.
- Inclui estilo elegante com **bordas arredondadas** e **sombra**.

---

### 2. Depoimentos Animados
- Cada depoimento na página aparece com uma animação suave de **fade-in** e deslocamento vertical (`translateY`).
- A animação é escalonada, com pequenos delays para criar efeito de entrada sequencial.
- Melhora a experiência visual da página.

---

### 3. Cards com Alteração de Cores
- Botões para alternar os cards entre cores **sóbrias e elegantes**.
- Cores definidas: `#f5f5f7`, `#232946`, `#1a202c`, `#e5e7eb`, `#111827`.
- Ajuste automático da cor do texto dependendo da cor de fundo.
- Botão para restaurar a cor original.

---

### 4. Calculadora Simples com Histórico
- Permite realizar operações básicas: `+`, `-`, `*`, `/`.
- Exibe resultados imediatamente.
- Mantém um **histórico das últimas 5 operações**.
- Tratamento de erros: divisão por zero e entradas inválidas.

---

### 5. Relógio Digital
- Exibe data e hora atual em formato brasileiro (`pt-BR`).
- Atualiza a cada segundo.
- Estilizado com fundo semi-transparente, bordas arredondadas e fonte em negrito.

---

### 6. Lista de Tarefas com Prioridade
- Adicionar tarefas com texto livre.
- Permite definir **prioridade**: Alta, Normal ou Baixa.
- Botões para **editar** e **remover** tarefas.
- Marcar tarefas como concluídas clicando nelas.
- Persistência usando **localStorage**.
- Filtragem por prioridade e status (pendentes/concluídas/todas).
- Animação ao adicionar nova tarefa.
- Contador de tarefas atualizado automaticamente.
- Limite de 10 tarefas com notificação especial via toast.

---

### 7. Ocultar/Mostrar Elementos com Fade
- Botão para alternar visibilidade de elementos.
- Transição suave de opacidade ao mostrar ou ocultar elementos.

---

### 8. Integração com API Externa
- Consome a API `JSONPlaceholder`.
- Busca informações de usuário aleatório, incluindo:
  - Nome
  - Email
  - Cidade
- Exibe os **3 primeiros posts** do usuário.
- Tratamento de erros em caso de falha na requisição.
- Limpeza dos dados usando tecla `Esc`.

---

### 9. Janela Modal com Formulário de Feedback
- Modal genérico para envio de feedback.
- Pode ser aberto por diferentes seções da página.
- Fecha ao clicar fora ou no botão de fechar.
- Formulário permite enviar feedback, exibindo mensagem de confirmação via toast.

---

### 10. Contador de Caracteres
- Implementado com barra de progresso `<progress>`.
- Atualiza em tempo real o número de caracteres restantes.
- Aplicável a múltiplos campos de texto.

---

### 11. Scroll Suave e Botão "Voltar ao Topo"
- Links com scroll suave para seções internas da página.
- Botão fixo aparece após rolar 200px da página.
- Ao clicar, rola suavemente até o topo.

---

### 12. Alternar Tema (Claro/Escuro)
- Botão para alternar entre modo claro e escuro.
- Preferência salva no **localStorage**.
- Suporte a toggle visual imediato.
- Feedback via toast.

---

### 13. Quiz Interativo
- Sistema de perguntas e respostas com botões.
- Feedback imediato: correto (verde) ou incorreto (vermelho).
- Pontuação acumulativa exibida na tela.
- Atalhos de teclado para responder rapidamente.
- Não permite alterações após envio, mantendo pontuação consistente.

---

### 14. Notificações Toast
- Sistema de mensagens temporárias (`toast`) em qualquer ação.
- Posicionamento fixo no canto inferior direito.
- Suporta mensagens curtas e durações configuráveis.
- Usado para feedbacks de tarefas, temas e quiz.

---

### 15. Atalhos de Teclado
- `Alt + 1` e `Alt + 2`: responder quiz automaticamente.
- `Ctrl + Enter` (ou `Cmd + Enter`): adicionar tarefa.
- `Escape`: limpar resultados da API.

---

### 16. Controles Extras Dinâmicos
- Botões criados dinamicamente para:
  - Exportar tarefas como JSON.
  - Importar tarefas via prompt.
  - Filtrar tarefas.
  - Limpar todas as tarefas.
- Integração completa com **localStorage**.

---

### 17. Funcionalidades Criativas (Extras)
- Contador de cliques no botão de adicionar tarefas com mensagens especiais.
- Easter egg (removido por elegância) para digitar "surpresa".
- Código preparado para efeitos de confete ao alternar tema (opcional).

---

## Estrutura de Arquivos
/projeto-interativo/
├─ index.html
├─ style.css
├─ script.js
├─ README.md
└─ assets/
├─ imagens/
└─ icones/

---

## Tecnologias Utilizadas
- **HTML5**: Estrutura da página.
- **CSS3**: Estilização avançada, animações e temas.
- **JavaScript (Vanilla JS)**: Interatividade, manipulação do DOM, eventos e integração com APIs.
- **localStorage**: Persistência de tarefas e tema.
- **JSONPlaceholder API**: Demonstração de consumo de API REST.

---

## Observações
- Código modular e comentado para fácil manutenção.
- Todas as funcionalidades são integradas sem uso de frameworks externos.
- Responsivo e compatível com navegadores modernos.
- Funcionalidades podem ser facilmente estendidas ou modificadas.
- Sistema preparado para integração futura com frameworks ou back-end.

---

## Sugestões de Melhorias Futuras
- Implementar edição inline de tarefas ao persistir.
- Suporte a múltiplos quizzes e pontuações separadas.
- Exportar/importar tarefas via **arquivo** em vez de prompt.
- Animações CSS mais elaboradas para feedback visual.
- Suporte a tema automático baseado no horário do sistema.
- Suporte a usuários logados para persistência no servidor.
- Adição de efeitos visuais criativos opcionais, como confete ou partículas.

---

## Conclusão
Este projeto demonstra uma aplicação web interativa completa, utilizando **JavaScript puro**, com múltiplas funcionalidades que simulam aplicativos reais.  
É ideal para estudo de DOM, eventos, persistência local e integração com APIs.  

Ele serve tanto como base para aprendizado quanto para expansão em projetos mais complexos.

---

### Autor
Gustavo Donizete Pereira Guarino

---

### Licença
Projeto livre para estudos e aprimoramento pessoal.
