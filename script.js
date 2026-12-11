const titulo = document.getElementById("titulo-principal");
const descricao = document.getElementById("descricao");
const botao = document.getElementById("btn-alterar");
const botao2 = document.getElementById("btn-voltar");



botao.onclick = function () {
	document.body.style.backgroundColor = "lightblue";
	titulo.textContent = "O DOM foi alterado com JavaScript!";
	descricao.textContent = "O texto e as cores mudaram sem recarregar a página.";
	titulo.style.color = "blue";
	descricao.style.color = "green";
};

botao2.addEventListener("click", function () {
	document.body.style.backgroundColor = "CadetBlue";
	titulo.textContent = "Bem-vindo à nossa aula!";
	descricao.textContent = "Clica no botão abaixo para ver o JavaScript a alterar esta página.";
	titulo.style.color = "DarkSlateGrey";
	descricao.style.color = "Black";
});
