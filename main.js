/* ===================== CARROSSEL LIVROS 3D ===================== */

// ângulo inicial do carrossel 3D
let angle = 0;

// seleciona o elemento que contém as imagens em círculo
const carousel = document.querySelector(".carousel3d");

// botões de navegação do carrossel 3D
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

// quando clicar no botão "next", gira o carrossel 60 graus para a direita
nextBtn.addEventListener("click", () => {
  angle += 60; // gira para o próximo
  carousel.style.transform = `translateZ(-350px) rotateY(${angle}deg)`;
});

// quando clicar no botão "prev", gira -60 graus (volta)
prevBtn.addEventListener("click", () => {
  angle -= 60; // gira para o anterior
  carousel.style.transform = `translateZ(-350px) rotateY(${angle}deg)`;
});

// animação automática do carrossel
setInterval(() => {
  angle += 60; // gira sozinho
  carousel.style.transform = `translateZ(-350px) rotateY(${angle}deg)`;
}, 4000); // a cada 4 segundos

/* ===================== CARROSSEL EQUIPAMENTO ===================== */
/* =========================
      CARROSSEL — NOVA VERSÃO
   ========================= */

// trilho onde ficam todos os cards
const track = document.querySelector(".carrossel-track");

// transforma os elementos filhos da track em array
const cards = Array.from(track.children);

// botões esquerda e direita
const btnLeft = document.querySelector(".btn-nav.left");
const btnRight = document.querySelector(".btn-nav.right");

let index = 0; // posição atual do carrossel
let autoplayInterval = null; // controle do autoplay

// duplica todos os cards para permitir looping infinito real
cards.forEach((card) => {
  const clone = card.cloneNode(true); // copia o card
  track.appendChild(clone); // adiciona ao final
});

// calcula largura de cada card (incluindo gap)
const cardWidth = cards[0].offsetWidth + 30;

// função que move o carrossel automaticamente
function moveCarousel() {
  index++; // avança índice
  track.style.transition = "transform 0.50s ease";
  track.style.transform = `translateX(-${index * cardWidth}px)`;

  // quando chega no fim do carrossel duplicado...
  setTimeout(() => {
    const totalCards = track.children.length;

    // volta para o início sem animação (efeito looping)
    if (index >= totalCards - 3) {
      index = 0;
      track.style.transition = "none";
      track.style.transform = `translateX(0px)`;
    }
  }, 520);
}

// botão direita → move o carrossel
btnRight.addEventListener("click", moveCarousel);

// botão esquerda → volta um card se não estivermos no início
btnLeft.addEventListener("click", () => {
  if (index === 0) return; // evita índices negativos

  index--;
  track.style.transition = "transform 0.50s ease";
  track.style.transform = `translateX(-${index * cardWidth}px)`;
});

// inicia autoplay chamando moveCarousel repetidamente
function startAutoplay() {
  autoplayInterval = setInterval(moveCarousel, 2500);
}

// pausa autoplay
function stopAutoplay() {
  clearInterval(autoplayInterval);
}

// pausa ao passar mouse no carrossel
document
  .querySelector(".carousel-wrapper")
  .addEventListener("mouseenter", stopAutoplay);

// volta autoplay quando tira o mouse
document
  .querySelector(".carousel-wrapper")
  .addEventListener("mouseleave", startAutoplay);

// inicia autoplay quando a página carrega
startAutoplay();

/* ===================== CADASTRO DE LIVROS E EQUIPAMENTOS ===================== */

// pega todos os radio buttons que escolhem o tipo de item
const tipoRadios = document.querySelectorAll("input[name='tipoItem']");

// formulários individuais
const formLivro = document.getElementById("formLivro");
const formEquip = document.getElementById("formEquip");

// troca de formulário conforme o tipo selecionado
tipoRadios.forEach((radio) => {
  radio.addEventListener("change", () => {
    if (radio.value === "livro") {
      formLivro.style.display = "flex";
      formEquip.style.display = "none";
    } else {
      formLivro.style.display = "none";
      formEquip.style.display = "flex";
    }
  });
});

// carrega itens salvos no LocalStorage
let itens = JSON.parse(localStorage.getItem("itensCadastrados")) || [];

// salva os itens atualizados no LocalStorage
function salvarItens() {
  localStorage.setItem("itensCadastrados", JSON.stringify(itens));
}

// cria visualmente a lista de itens cadastrados
function listarItens() {
  const container = document.getElementById("listaContainer");
  container.innerHTML = "";

  itens.forEach((item, index) => {
    const card = document.createElement("div");
    card.className = "item-card";

    card.innerHTML = `
      <img src="${item.img}" alt="">
      <h4>${item.nome}</h4>
      <p>${item.tipo}</p>
      <button class="btn-excluir" onclick="excluirItem(${index})">Excluir</button>
    `;

    container.appendChild(card);
  });
}

// exclui item através do índice
function excluirItem(index) {
  itens.splice(index, 1); // remove do array
  salvarItens();
  listarItens();
}

// converte arquivo de imagem para Base64
function lerImagem(inputFile, callback) {
  if (!inputFile.files.length) return callback("");

  const reader = new FileReader();
  reader.onload = (e) => callback(e.target.result);
  reader.readAsDataURL(inputFile.files[0]);
}

// ----------- CADASTRAR LIVRO ---------------
formLivro.addEventListener("submit", (e) => {
  e.preventDefault();

  lerImagem(document.getElementById("livroImagem"), (img64) => {
    itens.push({
      tipo: "Livro",
      nome: document.getElementById("livroTitulo").value,
      autor: document.getElementById("livroAutor").value,
      ano: document.getElementById("livroAno").value,
      genero: document.getElementById("livroGenero").value,
      img: img64 || "img/placeholder.png",
    });

    salvarItens();
    listarItens();
    formLivro.reset();
  });
});

// ----------- CADASTRAR EQUIPAMENTO ----------
formEquip.addEventListener("submit", (e) => {
  e.preventDefault();

  lerImagem(document.getElementById("equipImagem"), (img64) => {
    itens.push({
      tipo: "Equipamento",
      nome: document.getElementById("equipNome").value,
      marca: document.getElementById("equipMarca").value,
      modelo: document.getElementById("equipModelo").value,
      img: img64 || "img/placeholder.png",
    });

    salvarItens();
    listarItens();
    formEquip.reset();
  });
});

// inicia a listagem na primeira abertura da página
listarItens();

/* ===================== CADASTRAR USUARIO ===================== */

// carrega usuarios do LocalStorage
let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

// salva no LocalStorage
function salvarUsuarios() {
  localStorage.setItem("usuarios", JSON.stringify(usuarios));
}

// converte arquivo para Base64 (Promessa)
function arquivoParaBase64(arquivo) {
  return new Promise((resolve) => {
    const leitor = new FileReader();
    leitor.onload = () => resolve(leitor.result);
    leitor.readAsDataURL(arquivo);
  });
}

// exibe a lista de usuários cadastrados
function atualizarLista() {
  const lista = document.getElementById("listaUsuarios");
  lista.innerHTML = "";

  usuarios.forEach((user, index) => {
    const card = document.createElement("div");
    card.className = "user-card";

    card.innerHTML = `
      <img src="${user.foto}">
      <h4>${user.nome}</h4>
      <p>${user.email}</p>
      <p>${user.cargo}</p>
      <button class="btn-del" onclick="excluirUsuario(${index})">Excluir</button>
    `;

    lista.appendChild(card);
  });
}

// exclui usuário pelo índice
function excluirUsuario(i) {
  usuarios.splice(i, 1);
  salvarUsuarios();
  atualizarLista();
}

// evento de envio do formulário de cadastro de usuário
document.getElementById("formUsuario").addEventListener("submit", async (e) => {
  e.preventDefault();

  const nome = document.getElementById("userNome").value;
  const email = document.getElementById("userEmail").value;
  const cargo = document.getElementById("userCargo").value;
  const file = document.getElementById("userImagem").files[0];

  let foto = "img/default-user.png";

  if (file) {
    foto = await arquivoParaBase64(file);
  }

  usuarios.push({ nome, email, cargo, foto });

  salvarUsuarios();
  atualizarLista();

  e.target.reset();
});

// inicia exibição dos usuários cadastrados
atualizarLista();
