

let transacoes = JSON.parse(localStorage.getItem("transacoes")) || [];

const form = document.getElementById("form");
const lista = document.getElementById("lista");

function salvar(){
localStorage.setItem("transacoes", JSON.stringify(transacoes));
}

function atualizarResumo(){

let receitas = 0;
let despesas = 0;

transacoes.forEach(t=>{
if(t.tipo === "receita"){
receitas += t.valor;
}else{
despesas += t.valor;
}
});

document.getElementById("totalReceita").innerText = "R$ " + receitas.toFixed(2);
document.getElementById("totalDespesa").innerText = "R$ " + despesas.toFixed(2);
document.getElementById("saldo").innerText = "R$ " + (receitas - despesas).toFixed(2);

}

function renderizar(){

lista.innerHTML = "";

transacoes.forEach((t, index)=>{

let tr = document.createElement("tr");

tr.innerHTML = `
<td>${t.descricao}</td>
<td>R$ ${t.valor.toFixed(2)}</td>
<td>${t.tipo}</td>
<td><button class="delete" onclick="remover(${index})">X</button></td>
`;

lista.appendChild(tr);

});

atualizarResumo();
salvar();

}

function remover(index){
transacoes.splice(index,1);
renderizar();
}

form.addEventListener("submit", e=>{

e.preventDefault();

let descricao = document.getElementById("descricao").value;
let valor = parseFloat(document.getElementById("valor").value);
let tipo = document.getElementById("tipo").value;

transacoes.push({
descricao,
valor,
tipo
});

form.reset();

renderizar();

});

renderizar();

