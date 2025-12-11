/* ===================== CARROSSEL LIVROS 3D ===================== */
let angle = 0;
const carousel = document.querySelector(".carousel3d");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

nextBtn.addEventListener("click", () => {
  angle += 60; // gira para o próximo
  carousel.style.transform = `translateZ(-350px) rotateY(${angle}deg)`;
});

prevBtn.addEventListener("click", () => {
  angle -= 60; // gira para o anterior
  carousel.style.transform = `translateZ(-350px) rotateY(${angle}deg)`;
});

/* Automático */
setInterval(() => {
  angle += 60;
  carousel.style.transform = `translateZ(-350px) rotateY(${angle}deg)`;
}, 4000);

/* ===================== CARROSSEL EQUIPAMENTO ===================== */
// =========================
//   CARROSSEL — NOVA VERSÃO
// =========================

const track = document.querySelector(".carrossel-track");
const cards = Array.from(track.children);
const btnLeft = document.querySelector(".btn-nav.left");
const btnRight = document.querySelector(".btn-nav.right");

let index = 0;
let autoplayInterval = null;

// Duplicar cards para permitir infinito real
cards.forEach((card) => {
  const clone = card.cloneNode(true);
  track.appendChild(clone);
});

// Largura de cada card
const cardWidth = cards[0].offsetWidth + 30; // +gap

// Movimentar carrossel
function moveCarousel() {
  index++;
  track.style.transition = "transform 0.50s ease";
  track.style.transform = `translateX(-${index * cardWidth}px)`;

  // Reiniciar posição quando chegar no final
  setTimeout(() => {
    const totalCards = track.children.length;

    if (index >= totalCards - 3) {
      index = 0;
      track.style.transition = "none";
      track.style.transform = `translateX(0px)`;
    }
  }, 520);
}

// Botão direita
btnRight.addEventListener("click", moveCarousel);

// Botão esquerda
btnLeft.addEventListener("click", () => {
  if (index === 0) return;

  index--;
  track.style.transition = "transform 0.50s ease";
  track.style.transform = `translateX(-${index * cardWidth}px)`;
});

// Autoplay
function startAutoplay() {
  autoplayInterval = setInterval(moveCarousel, 2500);
}

function stopAutoplay() {
  clearInterval(autoplayInterval);
}

// Pausar ao passar mouse
document
  .querySelector(".carousel-wrapper")
  .addEventListener("mouseenter", stopAutoplay);
document
  .querySelector(".carousel-wrapper")
  .addEventListener("mouseleave", startAutoplay);

// Iniciar
startAutoplay();

/* ===================== CADASTRO DE LIVROS E EQUIPAMENTOS ===================== */
// Trocar formulário conforme seleção
const tipoRadios = document.querySelectorAll("input[name='tipoItem']");
const formLivro = document.getElementById("formLivro");
const formEquip = document.getElementById("formEquip");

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

// Carregar itens do LocalStorage
let itens = JSON.parse(localStorage.getItem("itensCadastrados")) || [];

function salvarItens() {
  localStorage.setItem("itensCadastrados", JSON.stringify(itens));
}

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

function excluirItem(index) {
  itens.splice(index, 1);
  salvarItens();
  listarItens();
}

// Função para ler imagem e converter Base64
function lerImagem(inputFile, callback) {
  if (!inputFile.files.length) return callback("");

  const reader = new FileReader();
  reader.onload = (e) => callback(e.target.result);
  reader.readAsDataURL(inputFile.files[0]);
}

// -------- CADASTRAR LIVRO --------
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

// -------- CADASTRAR EQUIPAMENTO --------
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

// Inicializar
listarItens();

// -------- CADASTRAR USUARIO --------
// ========== LOCALSTORAGE ==========
let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

//Salvar no localStorage
function salvarUsuarios() {
  localStorage.setItem("usuarios", JSON.stringify(usuarios));
}

//========== UPLOAD PARA BASE64 ==========
function arquivoParaBase64(arquivo) {
  return new Promise((resolve) => {
    const leitor = new FileReader();
    leitor.onload = () => resolve(leitor.result);
    leitor.readAsDataURL(arquivo);
  });
}

//========== EXIBIR LISTA ==========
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

function excluirUsuario(i) {
  usuarios.splice(i, 1);
  salvarUsuarios();
  atualizarLista();
}

//========== FORM CADASTRAR ==========
document.getElementById("formUsuario").addEventListener("submit", async (e) => {
  e.preventDefault();

  const nome = document.getElementById("userNome").value;
  const email = document.getElementById("userEmail").value;
  const cargo = document.getElementById("userCargo").value;
  const file = document.getElementById("userImagem").files[0];

  let foto = "img/default-user.png"; // caso sem imagem

  if (file) {
    foto = await arquivoParaBase64(file);
  }

  usuarios.push({ nome, email, cargo, foto });

  salvarUsuarios();
  atualizarLista();

  e.target.reset();
});

Inicializa;
atualizarLista();

// ====== RECUPERAR DADOS ======
// === MOSTRAR ITENS CADASTRADOS NO RELATÓRIO ===

// =========================
// BOTÕES DO RELATÓRIO
// =========================

// === MOSTRAR ITENS CADASTRADOS NO RELATÓRIO ===
// =========================
// BOTÕES DO RELATÓRIO
// =========================

// Onde aparece o relatório
/* ========================= RELATÓRIO — LISTAR DADOS ========================= */
