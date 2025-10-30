// --- 1. CONFIGURAÇÃO ---
// *****************************************************************
// ** ATENÇÃO: SUBSTITUA 'SEU_USUARIO_INSTAGRAM' PELO SEU USERNAME **
// *****************************************************************
const INSTAGRAM_USERNAME = 'c2amantos'; 

// Lista de Produtos (Camisas)
const PRODUTOS = [
    {
        id: 1,
        nome: "Camisa Real Madrid<br>25/26 CASA 1:1", 
        imagemCapa: "https://acdn-us.mitiendanube.com/stores/003/675/491/products/untitled-image-26-be30ec2c4f5d7e316717577010657073-1024-1024.webp", 
        imagensDetalhe: [
            "https://acdn-us.mitiendanube.com/stores/003/675/491/products/camisa-real-madrid-2526-i-home-torcedor-1-c8ae9c2daadc71949d17499258214185-1024-1024.webp",
            "https://acdn-us.mitiendanube.com/stores/003/675/491/products/camisa-real-madrid-2526-i-home-torcedor-9-6b5da20560dc95888c17499258218195-1024-1024.webp",
            "https://acdn-us.mitiendanube.com/stores/003/675/491/products/camisa-real-madrid-2526-i-home-torcedor-5-321d1ec71b8c30b82117499258216927-1024-1024.webp",
            "https://acdn-us.mitiendanube.com/stores/003/675/491/products/camisa-real-madrid-2526-i-home-torcedor-7-8df67538640c026b7117499258212768-1024-1024.webp",
            "https://acdn-us.mitiendanube.com/stores/003/675/491/products/camisa-real-madrid-2526-i-home-torcedor-6-81a52aeb6042979b2417499258216836-1024-1024.webp",
            "https://acdn-us.mitiendanube.com/stores/003/675/491/products/camisa-real-madrid-2526-i-home-torcedor-4-d5d4eee10dce056f0c17499258218400-1024-1024.webp",
            "https://acdn-us.mitiendanube.com/stores/003/675/491/products/camisa-real-madrid-2526-i-home-torcedor-3-45995188f1d5d0fc9c17499258217918-1024-1024.webp",
            
        ],
        tags: ["europeu", "la liga", "real madrid", "25/26"]
    },
    {
        id: 2,
        nome: "Camisa Manchester United 2007/08",
        imagemCapa: "https://i.ibb.co/t4M0Hk4/man-utd-08-frente.jpg", 
        imagensDetalhe: [
            "https://i.ibb.co/t4M0Hk4/man-utd-08-frente.jpg", 
            "https://i.ibb.co/J9k1T7r/man-utd-08-costas.jpg" 
        ],
        tags: ["europeu", "inglaterra", "premier league", "retro"]
    },
    {
        id: 3,
        nome: "Camisa Barcelona Home 2010/11",
        imagemCapa: "https://i.ibb.co/1n5L9fK/barcelona-11-frente.jpg", 
        imagensDetalhe: [
            "https://i.ibb.co/1n5L9fK/barcelona-11-frente.jpg", 
            "https://i.ibb.co/0XgV2b3/barcelona-11-detalhe.jpg" 
        ],
        tags: ["europeu", "espanha", "la liga", "retro"]
    },
    {
        id: 4,
        nome: "Camisa Flamengo 2024 Home",
        imagemCapa: "https://i.ibb.co/6P6XgZ3/brasil-98-frente.jpg", 
        imagensDetalhe: [
            "https://i.ibb.co/6P6XgZ3/brasil-98-frente.jpg",
            "https://i.ibb.co/s6Q4H51/brasil-98-costas.jpg"
        ],
        tags: ["brasileirao", "brasil", "flamengo", "2024"]
    }
];

// Função para gerar o link do Direct do Instagram
function gerarLinkDirect(nomeProduto) {
    const mensagem = encodeURIComponent(`Olá! Tenho interesse na camisa: ${nomeProduto}. Poderia me enviar mais informações?`);
    return `https://ig.me/m/${INSTAGRAM_USERNAME}?ref=catalogo&text=${mensagem}`;
}

// Armazena as tags únicas para o menu de filtro
const tagsUnicas = [...new Set(PRODUTOS.flatMap(p => p.tags))];

// --- CONSTANTES DO DOM ---
const catalogoContainer = document.getElementById('catalogoContainer');
const filtroMenu = document.getElementById('filtroMenu');
const overlay = document.getElementById('overlay');
const barraPesquisa = document.getElementById('barraPesquisa');
const mensagemVazio = document.getElementById('mensagemVazio'); // Para a mensagem de "Nada Encontrado"
const statusFiltroContainer = document.getElementById('statusFiltroContainer'); // Para mostrar o filtro ativo

let tagAtiva = 'TODOS'; // Filtro de tag atualmente ativo

// --- FUNÇÕES DE MENU LATERAL ---

function abrirFiltro() {
    filtroMenu.style.width = '250px';
    overlay.style.width = '100%';
}

function fecharFiltro() {
    filtroMenu.style.width = '0';
    overlay.style.width = '0';
}

// --- FUNÇÕES DE FILTRO E PESQUISA ---

// Função para limpar a busca e o filtro
function limparBuscaEFiltro() {
    barraPesquisa.value = ''; // Limpa o campo de pesquisa
    aplicarFiltros('TODOS'); // Reseta para mostrar todos
    fecharFiltro(); // Garante que o menu lateral esteja fechado
}

// 1. Gera os botões de filtro no menu lateral
function gerarBotoesFiltro() {
    const container = document.getElementById('opcoesFiltroContainer');
    container.innerHTML = ''; 

    // Botão para mostrar todos
    const btnTodos = document.createElement('button');
    btnTodos.textContent = 'MOSTRAR TODOS';
    btnTodos.classList.add('pixel-btn');
    btnTodos.classList.add('ativo'); // Ativo por padrão
    btnTodos.onclick = () => {
        aplicarFiltros('TODOS');
        fecharFiltro(); 
    };
    container.appendChild(btnTodos);


    tagsUnicas.forEach(tag => {
        const button = document.createElement('button');
        button.textContent = tag.toUpperCase();
        button.classList.add('pixel-btn');
        button.onclick = () => {
            aplicarFiltros(tag);
            fecharFiltro(); 
        };
        container.appendChild(button);
    });
}

// --- FUNÇÃO PARA ATUALIZAR STATUS VISÍVEL ---
function atualizarStatusFiltro(tag, termo) {
    statusFiltroContainer.innerHTML = ''; // Limpa o conteúdo anterior
    
    let filtroAplicado = false;

    // 1. Exibir o Filtro de Tag (se não for TODOS)
    if (tag !== 'TODOS') {
        const tagElemento = document.createElement('div');
        tagElemento.classList.add('status-filtro-tag');
        tagElemento.textContent = `TAG: ${tag.toUpperCase()}`;
        // Remove a tag, mas mantém a busca
        tagElemento.onclick = () => {
            aplicarFiltros('TODOS', termo); 
        };
        statusFiltroContainer.appendChild(tagElemento);
        filtroAplicado = true;
    }

    // 2. Exibir o Filtro de Pesquisa (se houver termo)
    if (termo && termo.trim().length > 0) {
        const termoElemento = document.createElement('div');
        termoElemento.classList.add('status-filtro-tag');
        termoElemento.textContent = `BUSCA: "${termo.toUpperCase()}"`;
        // Remove a busca, mas mantém a tag
        termoElemento.onclick = () => {
            barraPesquisa.value = ''; // Limpa o input
            aplicarFiltros(tag, ''); 
        };
        statusFiltroContainer.appendChild(termoElemento);
        filtroAplicado = true;
    }
}


// 2. Aplica o filtro (por tag ou por pesquisa) - FUNÇÃO PRINCIPAL
function aplicarFiltros(tag = tagAtiva, termoBusca = barraPesquisa.value) {
    tagAtiva = tag;
    let contadorVisivel = 0; 
    
    // Atualiza o estado visual dos botões de filtro no menu lateral
    document.querySelectorAll('.opcoes-filtro button').forEach(btn => {
        const btnText = btn.textContent.toLowerCase().trim();
        const tagCompare = tag.toLowerCase().trim();

        if (btnText === tagCompare || (tagCompare === 'todos' && btnText === 'mostrar todos')) {
            btn.classList.add('ativo');
        } else {
            btn.classList.remove('ativo');
        }
    });

    const termo = termoBusca.toLowerCase().trim();

    // Itera sobre todos os cartões de produto
    document.querySelectorAll('.produto-card').forEach(card => {
        const produtoId = card.dataset.id;
        const produto = PRODUTOS.find(p => p.id == produtoId);
        
        let visivel = true;
        
        // Filtro por Tag
        if (tagAtiva !== 'TODOS') {
            if (!produto.tags.includes(tagAtiva)) {
                visivel = false;
            }
        }
        
        // Filtro por Pesquisa
        if (termo.length > 0) {
            const nomeBusca = produto.nome.toLowerCase().replace('<br>', ' ');
            const tagsBusca = produto.tags.join(' ').toLowerCase();
            
            if (!nomeBusca.includes(termo) && !tagsBusca.includes(termo)) {
                visivel = false;
            }
        }
        
        // Mostra ou esconde o cartão
        if (visivel) {
            card.classList.remove('oculto');
            contadorVisivel++; 
        } else {
            card.classList.add('oculto');
        }
    });

    // --- LÓGICA DE MENSAGEM DE VAZIO ---
    if (contadorVisivel === 0) {
        mensagemVazio.classList.remove('oculto'); 
    } else {
        mensagemVazio.classList.add('oculto');
    }
    
    // ATUALIZAÇÃO DO STATUS VISÍVEL
    atualizarStatusFiltro(tagAtiva, termoBusca);
}

// Função de pesquisa chamada pelo evento onkeyup
function filtrarCatalogo() {
    aplicarFiltros(tagAtiva, barraPesquisa.value);
}

// --- 4. GERAÇÃO DO CATÁLOGO E MODAL ---

// Função principal que desenha os cards na tela
function renderizarCatalogo() {
    catalogoContainer.innerHTML = '';
    PRODUTOS.forEach(produto => {
        const card = document.createElement('div');
        card.classList.add('produto-card');
        card.dataset.id = produto.id; 
        
        card.innerHTML = `
            <img src="${produto.imagemCapa}" alt="${produto.nome}">
            <h3>${produto.nome}</h3> 
            <a href="${gerarLinkDirect(produto.nome)}" class="btn-direct pixel-btn" target="_blank" onclick="event.stopPropagation()">
                ⭐ Quero Essa!
            </a>
        `;
        
        card.addEventListener('click', () => abrirModal(produto));
        catalogoContainer.appendChild(card);
    });
}

// Chamadas iniciais
renderizarCatalogo();
gerarBotoesFiltro();
atualizarStatusFiltro(tagAtiva, barraPesquisa.value); // Inicializa o status

// --- 5. FUNCIONALIDADE DO MODAL ---

const modal = document.getElementById('camisaModal');
const modalNome = document.getElementById('modalNome');
const modalImagensContainer = document.querySelector('.modal-imagens');
const modalBtnDirect = document.getElementById('modalBtnDirect');

function abrirModal(produto) {
    modalNome.innerHTML = produto.nome; 
    modalBtnDirect.href = gerarLinkDirect(produto.nome);

    modalImagensContainer.innerHTML = ''; 

    // 1. Adiciona a imagem principal
    const imgPrincipal = document.createElement('img');
    imgPrincipal.id = 'imagemPrincipalModal';
    imgPrincipal.src = produto.imagensDetalhe[0];
    imgPrincipal.alt = produto.nome;
    modalImagensContainer.appendChild(imgPrincipal);

    // 2. Adiciona o container das miniaturas (com SCROLL HORIZONTAL)
    const miniaturasContainer = document.createElement('div');
    miniaturasContainer.classList.add('miniaturas');

    // 3. Adiciona as miniaturas
    produto.imagensDetalhe.forEach((src, index) => {
        const miniatura = document.createElement('img');
        miniatura.classList.add('miniatura');
        miniatura.src = src;
        miniatura.alt = `Detalhe ${index + 1} de ${produto.nome}`;

        if (index === 0) {
            miniatura.classList.add('active');
        }

        miniatura.addEventListener('click', () => {
            imgPrincipal.src = src;
            document.querySelectorAll('.miniatura').forEach(m => m.classList.remove('active'));
            miniatura.classList.add('active');
        });
        
        miniaturasContainer.appendChild(miniatura);
    });

    modalImagensContainer.appendChild(miniaturasContainer);
    
    modal.style.display = 'block';
}

function fecharModal() {
    modal.style.display = 'none';
}

// Fecha o modal se o usuário clicar fora dele
window.addEventListener('click', (event) => {
    if (event.target === modal) {
        fecharModal();
    }
});