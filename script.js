class Usuario {

constructor(id, nome, idade, foto){
this.id = id;
this.nome = nome;
this.idade = idade;
this.foto = foto;
}

gerarCard(){
return`
<div class="card">

<img src="${this.foto}">

<h3>${this.nome}</h3>

<p>${this.idade} anos</p>

<button onclick="editarUsuario(${this.id})">Editar</button>
<button onclick="excluirUsuario(${this.id})">Excluir</button>

</div>
`;
}
}

let usuarios = [];

let fotoAtual = "";

let editandoId = null;


window.onload = function(){

let dados = localStorage.getItem("usuarios");

if(dados){

usuarios = JSON.parse(dados).map(u =>
new Usuario(u.id,u.nome,u.idade,u.foto)
);

atualizarLista();

}

}


function ativarCamera(){

navigator.mediaDevices.getUserMedia({video:true})

.then(stream=>{
document.getElementById("video").srcObject = stream;
})

.catch(()=>{
alert("Permissão de câmera negada.");
});

}


function capturarFoto(){

let video = document.getElementById("video");
let canvas = document.getElementById("canvas");
let context = canvas.getContext("2d");

canvas.width = video.videoWidth;
canvas.height = video.videoHeight;

context.drawImage(video,0,0);

fotoAtual = canvas.toDataURL("image/png");

document.getElementById("dragArea").innerHTML =
`<img src="${fotoAtual}" width="100">`;

}


function cadastrar(){

let nome = document.getElementById("nome").value;
let idade = document.getElementById("idade").value;

if(!nome || !idade || !fotoAtual){
alert("Preencha todos os campos.");
return;
}

if(editandoId !== null){

usuarios = usuarios.map(u=>{
if(u.id === editandoId){
return new Usuario(editandoId,nome,idade,fotoAtual);
}
return u;
});

editandoId = null;

}else{

let usuario = new Usuario(
Date.now(),
nome,
idade,
fotoAtual
);

usuarios.push(usuario);

}

atualizarLista();

document.getElementById("nome").value="";
document.getElementById("idade").value="";
fotoAtual="";
document.getElementById("dragArea").innerHTML="Arraste a foto capturada aqui";

}


function editarUsuario(id){

let usuario = usuarios.find(u=>u.id === id);

document.getElementById("nome").value = usuario.nome;
document.getElementById("idade").value = usuario.idade;

fotoAtual = usuario.foto;

editandoId = id;

}


function excluirUsuario(id){

usuarios = usuarios.filter(u=>u.id !== id);

atualizarLista();

}


function ordenarIdade(){

usuarios.sort((a,b)=> Number(a.idade) - Number(b.idade));

atualizarLista();

}


function filtrarNome(){

let valor = document.getElementById("busca").value.toLowerCase();

let filtrados = usuarios.filter(u=>
u.nome.toLowerCase().includes(valor)
);

renderizarFiltrados(filtrados);

}


function buscarNome(){

let valor = document.getElementById("busca").value.toLowerCase();

let resultado = usuarios.filter(u=>
u.nome.toLowerCase().includes(valor)
);

renderizarFiltrados(resultado);

}


function renderizarFiltrados(lista){

let container = document.getElementById("listaUsuarios");

container.innerHTML="";

lista.forEach(u=>{
container.innerHTML += u.gerarCard();
});

}


function limparTodos(){

if(confirm("Deseja apagar todos os usuários?")){
usuarios = [];
atualizarLista();
}

}


function alternarTema(){

document.body.classList.toggle("dark");

}


function atualizarLista(){

let lista = document.getElementById("listaUsuarios");

lista.innerHTML="";

usuarios.forEach(u=>{
lista.innerHTML += u.gerarCard();
});

document.getElementById("contadorUsuarios").innerText =
"Total de usuários: " + usuarios.length;

localStorage.setItem("usuarios",JSON.stringify(usuarios));

}