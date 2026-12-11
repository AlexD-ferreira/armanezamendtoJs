/* ==========================================================================
   SENAI MINAS GERAIS • CURSO TÉCNICO EM PROGRAMAÇÃO PARA INTERNET
   DESENVOLVIMENTO FRONT-END • AULA 25 (07/12/2026)
   LABORATÓRIO PRÁTICO: LOCALSTORAGE & JSON (4 BLOCOS)
   ========================================================================== */


/* ==========================================================================
   BLOCO 1: SALVANDO E LENDO STRINGS (setItem & getItem)
   ==========================================================================
   Atividade 1.1: Salvando o Apelido no Navegador
   - Capture #input-apelido, #btn-salvar-apelido e #apelido-salvo.
   - Ao clicar em "Salvar", leia o valor digitado (usando .trim()).
   - Se não estiver vazio, salve no localStorage com a chave "apelidoUsuario"
     e atualize o texto de #apelido-salvo na tela.

   Atividade 1.2: Restauração Automática ao Abrir a Página
   - Logo ao carregar o script, verifique com localStorage.getItem("apelidoUsuario")
     se já existe um apelido salvo.
   - Se existir, exiba esse apelido em #apelido-salvo (teste pressionando F5!).
   ========================================================================== */

// Escreva o código do Bloco 1 abaixo:

// Atividade 1.1: Salvando o Apelido no Navegador
const inputApelido = document.querySelector('#input-apelido');
const btnSalvarApelido = document.querySelector('#btn-salvar-apelido');
const apelidoSalvo = document.querySelector('#apelido-salvo');

btnSalvarApelido.addEventListener('click',(event) => {
  const apelido = inputApelido.value.trim()
  if (apelido.length > 0){
  localStorage.setItem('apelidoUsuario',apelido);
  apelidoSalvo.textContent = apelido ;
  }

});

// Atividade 1.2: Restauração Automática ao Abrir a Página

let apelido = localStorage.getItem('apelidoUsuario');
if (apelido != null){
  apelidoSalvo.textContent = apelido
} 

/* ==========================================================================
   BLOCO 2: PREFERÊNCIA DE TEMA & REMOÇÃO DE CHAVES (removeItem)
   ==========================================================================
   Atividade 2.1: Apagando o Apelido Salvo
   - Capture o botão #btn-limpar-apelido.
   - Ao clicar, remova a chave "apelidoUsuario" usando localStorage.removeItem()
     e volte o texto de #apelido-salvo para "Visitante".

   Atividade 2.2: Tema Claro/Escuro Persistente
   - Capture o botão #btn-tema.
   - Ao clicar, alterne a classe "tema-claro" no document.body.
   - Salve no localStorage (chave "temaPreferido") o valor "claro" ou "escuro".
   - Ao carregar a página, leia "temaPreferido" e aplique "tema-claro" no body
     caso o valor salvo seja "claro".
   ========================================================================== */

// Escreva o código do Bloco 2 abaixo:

//  Atividade 2.1: Apagando o Apelido Salvo

const botaoLimpar = document.querySelector('#btn-limpar-apelido');
botaoLimpar.addEventListener('click',(event) => {
  localStorage.removeItem('apelidoUsuario');
  apelidoSalvo.textContent = "Visitante";
})

// Atividade 2.2: Tema Claro/Escuro Persistente

const botaoTema = document.querySelector('#btn-tema');
const temaSalvo = localStorage.getItem('temaPreferido');
if (temaSalvo === 'claro') {
  document.body.classList.add('tema-claro');
}
botaoTema.addEventListener('click',(event) => {
  const eTemaClaro = document.body.classList.toggle('tema-claro');
  if (eTemaClaro) {
    localStorage.setItem('temaPreferido', 'claro');
  } else {
    localStorage.setItem('temaPreferido', 'escuro');
  }
});


/* ==========================================================================
   BLOCO 3: SERIALIZANDO E RESTAURANDO ARRAYS (JSON.stringify & JSON.parse)
   ==========================================================================
   Atividade 3.1: Carregando Notas Salvas
   - Capture #form-anotacao, #input-anotacao, #lista-anotacoes e #total-anotacoes.
   - Leia a chave "minhasNotas" do localStorage usando JSON.parse().
   - Caso ainda não exista nada salvo (null), inicie com um array vazio [].
   - Crie uma função renderizarNotas() que atualize #lista-anotacoes e #total-anotacoes
     e chame-a ao iniciar a página.

   Atividade 3.2: Adicionando e Salvando Novas Notas
   - Escute o evento "submit" de #form-anotacao (com event.preventDefault()).
   - Se o texto digitado não estiver vazio, adicione ao array de notas, salve o
     array atualizado no localStorage usando JSON.stringify(), limpe o formulário
     e chame renderizarNotas().
   ========================================================================== */

// Escreva o código do Bloco 3 abaixo:

// Atividade 3.1: Carregando Notas Salvas

const formularioAnotacao = document.querySelector('#form-anotacao');
const inputAnotacao = document.querySelector('#input-anotacao');
const listaAnotacoes = document.querySelector('#lista-anotacoes');
const totalAnotacoes = document.querySelector('#total-anotacoes');

let novaNotas = JSON.parse(localStorage.getItem('minhasNotas'));

if (novaNotas === null) {
  novaNotas = [];
}

function renderizarNotas() {
  listaAnotacoes.textContent = novaNotas;
  totalAnotacoes.textContent = novaNotas.length;
}

renderizarNotas();

// Atividade 3.2: Adicionando e Salvando Novas Notas

formularioAnotacao.addEventListener('submit', function(event) {
  event.preventDefault(); 

   const texto = inputAnotacao.value.trim();
  
  if (texto.length > 0) {
    novaNotas.push(texto);
    const textoEmString = JSON.stringify(novaNotas);
    localStorage.setItem('minhasNotas', textoEmString);
    renderizarNotas();
    formularioAnotacao.reset();
  }

});


/* ==========================================================================
   BLOCO 4: LIMPEZA COMPLETA DA LISTA NO STORAGE
   ==========================================================================
   Atividade 4.1: Botão "Limpar Todas as Notas"
   - Capture o botão #btn-limpar-notas.
   - Ao clicar, esvazie o array de notas em memória, remova a chave "minhasNotas"
     do localStorage e chame renderizarNotas() para atualizar a tela para 0 notas.
   ========================================================================== */

// Escreva o código do Bloco 4 abaixo:

const botaoLimparNotas = document.querySelector('#btn-limpar-notas')

botaoLimparNotas.addEventListener('click',(event) => {
  novaNotas = [];
  localStorage.removeItem('minhasNotas');
  renderizarNotas();
})