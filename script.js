
//Antes de podermos alterar qualquer coisa na página, o JavaScript precisa de "encontrar" os elementos HTML.
// 'getElementById' procura um elemento específico através do atributo 'id' e guarda-o numa constante.
const titulo = document.getElementById("titulo-principal");
const descricao = document.getElementById("descricao");
const botao = document.getElementById("btn-alterar");
const botao2 = document.getElementById("btn-alterar2");


// Quando o utilizador clica neste botão, a função é executada.
//O código dentro das chavetas { ... } NÃO corre quando a página abre; 
//Fica em espera e só é executado no momento em que o utilizador clica no botão.
botao.onclick = function () {
    // A propriedade '.style' permite manipular o CSS diretamente (estilos inline).
    // Em CSS escreve-se 'background-color', mas em JavaScript usa-se camelCase ('backgroundColor').
	document.body.style.backgroundColor = "lightblue";
	// '.textContent' acede e substitui apenas o texto interior da tag HTML.
    // A alteração acontece na memória do navegador instantaneamente, sem precisar de recarregar a página (F5).
	titulo.textContent = "O DOM foi alterado com JavaScript!";
	descricao.textContent = "O texto e as cores mudaram sem recarregar a página.";
	titulo.style.color = "blue";
	descricao.style.color = "green";
};

//O método '.addEventListener(tipoDeEvento, funcaoAExecutar)' recebe dois argumentos
botao2.addEventListener("click", function () {
	document.body.style.backgroundColor = "lightgreen";
	titulo.textContent = "O DOM foi alterado com JavaScript!";
	descricao.textContent = "Clica no botão abaixo para ver o JavaScript a alterar esta página.";
	titulo.style.color = "DarkSlateGrey";
	descricao.style.color = "Black";
});