const linksMenu = document.querySelectorAll('nav a');
const paginaAtual = window.location.pathname.split('/').pop() || 'index.html';

linksMenu.forEach(link => {
    if (link.getAttribute('href') === paginaAtual) {
        link.classList.add('ativo');
    }
});

const cabecalho = document.getElementById('cabecalho');
window.addEventListener('scroll', () => {
    cabecalho.classList.toggle('scrolled', window.scrollY > 40);
});

const btnMenu = document.getElementById('btn-menu');
const menuPrincipal = document.getElementById('menu-principal');
if (btnMenu) {
    btnMenu.addEventListener('click', () => {
        menuPrincipal.classList.toggle('aberto');
    });
}

const btnContraste = document.getElementById('btn-contraste');
if (localStorage.getItem('altoContraste') === 'true') {
    document.body.classList.add('alto-contraste');
}

if (btnContraste) {
    btnContraste.addEventListener('click', () => {
        document.body.classList.toggle('alto-contraste');
        const ativo = document.body.classList.contains('alto-contraste');
        localStorage.setItem('altoContraste', ativo);
    });
}

const produtos = [
    {
        id: 1,
        nome: 'Café Bourbon Amarelo (250g)',
        categoria: 'graos',
        preco: 38.90,
        imagem: 'img/3.jpg',
        destaque: true
    },
    {
        id: 2,
        nome: 'Cappuccino Cremoso Artesanal',
        categoria: 'bebidas',
        preco: 14.50,
        imagem: 'img/4.jpg',
        destaque: true
    },
    {
        id: 3,
        nome: 'Prensa Francesa Inox 600ml',
        categoria: 'acessorios',
        preco: 89.00,
        imagem: 'img/5.jpg',
        destaque: true
    },
    {
        id: 4,
        nome: 'Café Catuaí Vermelho (500g)',
        categoria: 'graos',
        preco: 64.00,
        imagem: 'img/6.jpg',
        destaque: false
    },
    {
        id: 5,
        nome: 'Cold Brew Garrafa 300ml',
        categoria: 'bebidas',
        preco: 16.00,
        imagem: 'img/7.jpg',
        destaque: false
    },
    {
        id: 6,
        nome: 'Moedor Manual de Cerâmica',
        categoria: 'acessorios',
        preco: 115.00,
        imagem: 'img/8.jpg',
        destaque: false
    }
];

function formatarMoeda(valor) {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

let itensCarrinho = JSON.parse(localStorage.getItem('itensCarrinho')) || [];
const contadorElemento = document.getElementById('contador-carrinho');

function atualizarContadorHeader() {
    if (contadorElemento) {
        contadorElemento.textContent = itensCarrinho.length;
    }
}

atualizarContadorHeader();

function adicionarAoCarrinho(idProduto) {
    const produtoSelecionado = produtos.find(p => p.id === idProduto);
    if (!produtoSelecionado) return;

    itensCarrinho.push(produtoSelecionado);
    localStorage.setItem('itensCarrinho', JSON.stringify(itensCarrinho));
    atualizarContadorHeader();
    alert(`"${produtoSelecionado.nome}" foi adicionado ao carrinho!`);
}

function removerDoCarrinho(indice) {
    itensCarrinho.splice(indice, 1);
    localStorage.setItem('itensCarrinho', JSON.stringify(itensCarrinho));
    atualizarContadorHeader();
    renderizarPaginaCarrinho();
}

function renderizarPaginaCarrinho() {
    const listaCarrinho = document.getElementById('lista-carrinho');
    const resumoCarrinho = document.getElementById('resumo-carrinho');
    const valorTotalElemento = document.getElementById('valor-total');

    if (!listaCarrinho) return;

    if (itensCarrinho.length === 0) {
        listaCarrinho.innerHTML = `
            <div class="carrinho-vazio">
                <p>Seu carrinho está vazio no momento.</p>
                <a href="catalogo.html"><button class="btn-primario">Ver Catálogo de Produtos</button></a>
            </div>
        `;
        if (resumoCarrinho) resumoCarrinho.style.display = 'none';
        return;
    }

    if (resumoCarrinho) resumoCarrinho.style.display = 'flex';

    let somaTotal = 0;
    listaCarrinho.innerHTML = itensCarrinho.map((item, index) => {
        somaTotal += item.preco;
        return `
            <article class="item-carrinho">
                <div class="item-carrinho-info">
                    <img src="${item.imagem}" alt="${item.nome}">
                    <div>
                        <h3>${item.nome}</h3>
                        <p class="preco">${formatarMoeda(item.preco)}</p>
                    </div>
                </div>
                <button class="btn-perigo" onclick="removerDoCarrinho(${index})">
                    Remover
                </button>
            </article>
        `;
    }).join('');

    if (valorTotalElemento) {
        valorTotalElemento.textContent = formatarMoeda(somaTotal);
    }
}

renderizarPaginaCarrinho();

const btnLimparCarrinho = document.getElementById('btn-limpar-carrinho');
if (btnLimparCarrinho) {
    btnLimparCarrinho.addEventListener('click', () => {
        itensCarrinho = [];
        localStorage.setItem('itensCarrinho', JSON.stringify(itensCarrinho));
        atualizarContadorHeader();
        renderizarPaginaCarrinho();
    });
}

const btnFinalizar = document.getElementById('btn-finalizar');
if (btnFinalizar) {
    btnFinalizar.addEventListener('click', () => {
        alert('Pedido finalizado com sucesso! Obrigado pela preferência.');
        itensCarrinho = [];
        localStorage.setItem('itensCarrinho', JSON.stringify(itensCarrinho));
        atualizarContadorHeader();
        renderizarPaginaCarrinho();
    });
}

const slides = [
    {
        imagem: 'img/1.jpg',
        titulo: 'Cafés Especiais Torrados na Hora',
        descricao: 'Grãos selecionados direto do produtor para a sua xícara.'
    },
    {
        imagem: 'img/2.jpg',
        titulo: 'Kits de Extração e Acessórios',
        descricao: 'Tudo o que você precisa para preparar um café filtrado perfeito em casa.'
    },
    {
        imagem: 'img/3.jpg',
        titulo: 'Assinatura Mensal de Grãos',
        descricao: 'Receba microlotes exclusivos de Café Bourbon Amarelo todos os meses.'
    }
];

let slideAtual = 0;
const imgCarrossel = document.getElementById('carrossel-img');
const tituloCarrossel = document.getElementById('carrossel-titulo');
const descCarrossel = document.getElementById('carrossel-desc');
const btnAnterior = document.getElementById('btn-anterior');
const btnProximo = document.getElementById('btn-proximo');

function atualizarCarrossel() {
    if (!imgCarrossel) return;
    imgCarrossel.src = slides[slideAtual].imagem;
    imgCarrossel.alt = slides[slideAtual].titulo;
    tituloCarrossel.textContent = slides[slideAtual].titulo;
    descCarrossel.textContent = slides[slideAtual].descricao;
}

if (btnAnterior && btnProximo) {
    btnAnterior.addEventListener('click', () => {
        slideAtual = (slideAtual - 1 + slides.length) % slides.length;
        atualizarCarrossel();
    });

    btnProximo.addEventListener('click', () => {
        slideAtual = (slideAtual + 1) % slides.length;
        atualizarCarrossel();
    });
}

function criarCardProduto(produto) {
    return `
        <article class="card-produto">
            <div>
                <img src="${produto.imagem}" alt="${produto.nome}">
                <h3>${produto.nome}</h3>
                <p>Categoria: ${produto.categoria.toUpperCase()}</p>
            </div>
            <div>
                <p class="preco">${formatarMoeda(produto.preco)}</p>
                <button class="btn-primario" onclick="adicionarAoCarrinho(${produto.id})">
                    Adicionar ao Carrinho
                </button>
            </div>
        </article>
    `;
}

const galeriaDestaques = document.getElementById('galeria-destaques');
if (galeriaDestaques) {
    const destaques = produtos.filter(p => p.destaque);
    galeriaDestaques.innerHTML = destaques.map(criarCardProduto).join('');
}

const galeriaCatalogo = document.getElementById('galeria-catalogo');
const botoesFiltro = document.querySelectorAll('.btn-filtro');

function renderizarCatalogo(categoria = 'todos') {
    if (!galeriaCatalogo) return;
    const filtrados = categoria === 'todos' 
        ? produtos 
        : produtos.filter(p => p.categoria === categoria);
    
    galeriaCatalogo.innerHTML = filtrados.map(criarCardProduto).join('');
}

if (galeriaCatalogo) {
    renderizarCatalogo('todos');

    botoesFiltro.forEach(botao => {
        botao.addEventListener('click', () => {
            botoesFiltro.forEach(b => b.classList.remove('filtro-ativo'));
            botao.classList.add('filtro-ativo');

            const categoriaSelecionada = botao.getAttribute('data-categoria');
            renderizarCatalogo(categoriaSelecionada);
        });
    });
}