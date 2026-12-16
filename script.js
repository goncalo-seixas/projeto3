// 1. SELECIONAR ELEMENTOS DO DOM
//Antes de podermos alterar qualquer coisa na página, o JavaScript precisa de "encontrar" os elementos HTML.
// O 'document' representa a página HTML carregada no navegador.
// 'getElementById' procura um elemento específico através do atributo 'id' e guarda-o numa constante.

const titulo = document.getElementById("titulo-principal");
const descricao = document.getElementById("descricao");
const botao = document.getElementById("btn-alterar");
const botao2 = document.getElementById("btn-voltar");


// 2. EVENTO DO PRIMEIRO BOTÃO (usando a propriedade .onclick)
//Os eventos são ações que acontecem na página (cliques, teclas, movimento do rato). Aqui usámos a propriedade '.onclick' do botão.
// Quando o utilizador clica neste botão, a função anónima é executada.
//Atribuímos uma "função anónima" (uma função sem nome) ao evento de clique.
//O código dentro das chavetas { ... } NÃO corre quando a página abre; 
//Fica em espera e só é executado no momento em que o utilizador clica no botão.

botao.onclick = function () {
	// 'document.body' dá acesso direto à tag <body> da página.
    // A propriedade '.style' permite manipular o CSS diretamente (estilos inline).
    // Em CSS escreve-se 'background-color', mas em JavaScript usa-se camelCase ('backgroundColor').
	document.body.style.backgroundColor = "lightblue";
	// '.textContent' acede e substitui apenas o texto interior da tag HTML.
    // A alteração acontece na memória do navegador instantaneamente, sem precisar de recarregar a página (F5).
	titulo.textContent = "O DOM foi alterado com JavaScript!";
	descricao.textContent = "O texto e as cores mudaram sem recarregar a página.";
	// Altera a propriedade CSS 'color' (cor da letra) de cada elemento selecionado.
	titulo.style.color = "blue";
	descricao.style.color = "green";
};


//PARTE 3: OUVIR EVENTOS COM '.addEventListener()'
//O método '.addEventListener(tipoDeEvento, funcaoAExecutar)' recebe dois argumentos:
//1.O nome do evento em texto: neste caso, "click".
//2.A função (callback) que será chamada sempre que esse evento ocorrer.
botao2.addEventListener("click", function () {
	document.body.style.backgroundColor = "CadetBlue";
	titulo.textContent = "Bem-vindo à nossa aula!";
	descricao.textContent = "Clica no botão abaixo para ver o JavaScript a alterar esta página.";
	titulo.style.color = "DarkSlateGrey";
	descricao.style.color = "Black";
});
