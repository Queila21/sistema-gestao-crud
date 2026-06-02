const URL_PROD = 'http://localhost:3000/produtos';
const URL_LIVROS = 'http://localhost:3000/livros';

// Função auxiliar para formatar valores em Real (R$)
function formatarMoeda(valor) {
    return Number(valor).toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });
}

// --- FUNÇÕES PARA PRODUTOS ---
async function carregarProdutos() {
    const res = await fetch(URL_PROD);
    const produtos = await res.json();
    const lista = document.getElementById('lista-produtos');
    lista.innerHTML = '';
    produtos.forEach(p => {
        lista.innerHTML += `
            <tr>
                <td>${p.nome}</td>
                <td>${formatarMoeda(p.preco)}</td>
                <td>
                    <button class="btn-edit" onclick="editarProduto(${p.id}, '${p.nome}', ${p.preco}, ${p.estoque})">Editar</button>
                    <button class="btn-del" onclick="eliminarProduto(${p.id})">X</button>
                </td>
            </tr>`;
    });
}

document.getElementById('form-produto').addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('prod-id').value;
    const dados = {
        nome: document.getElementById('prod-nome').value,
        preco: document.getElementById('prod-preco').value,
        estoque: document.getElementById('prod-estoque').value
    };
    
    await fetch(id ? `${URL_PROD}/${id}` : URL_PROD, {
        method: id ? 'PUT' : 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(dados)
    });
    document.getElementById('form-produto').reset();
    document.getElementById('prod-id').value = '';
    carregarProdutos();
});

async function eliminarProduto(id) {
    if(confirm("Deseja excluir este produto?")) {
        await fetch(`${URL_PROD}/${id}`, { method: 'DELETE' });
        carregarProdutos();
    }
}

// Função modificada para aceitar strings com aspas com segurança se necessário
function editarProduto(id, nome, preco, estoque) {
    document.getElementById('prod-id').value = id;
    document.getElementById('prod-nome').value = nome;
    document.getElementById('prod-preco').value = preco;
    document.getElementById('prod-estoque').value = estoque;
}

// --- FUNÇÕES PARA LIVROS ---
async function carregarLivros() {
    const res = await fetch(URL_LIVROS);
    const livros = await res.json();
    const lista = document.getElementById('lista-livros');
    lista.innerHTML = '';
    livros.forEach(l => {
        lista.innerHTML += `
            <tr>
                <td>${l.titulo}</td>
                <td>${l.autor}</td>
                <td>
                    <button class="btn-edit" onclick="editarLivro(${l.id}, '${l.titulo}', '${l.autor}', ${l.preco}, ${l.estoque})">Editar</button>
                    <button class="btn-del" onclick="eliminarLivro(${l.id})">X</button>
                </td>
            </tr>`;
    });
}

document.getElementById('form-livro').addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('livro-id').value;
    const dados = {
        titulo: document.getElementById('livro-titulo').value,
        autor: document.getElementById('livro-autor').value,
        preco: document.getElementById('livro-preco').value,
        estoque: document.getElementById('livro-estoque').value
    };
    
    await fetch(id ? `${URL_LIVROS}/${id}` : URL_LIVROS, {
        method: id ? 'PUT' : 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(dados)
    });
    document.getElementById('form-livro').reset();
    document.getElementById('livro-id').value = '';
    carregarLivros();
});

async function eliminarLivro(id) {
    if(confirm("Deseja excluir este livro?")) {
        await fetch(`${URL_LIVROS}/${id}`, { method: 'DELETE' });
        carregarLivros();
    }
}

function editarLivro(id, titulo, autor, preco, estoque) {
    document.getElementById('livro-id').value = id;
    document.getElementById('livro-titulo').value = titulo;
    document.getElementById('livro-autor').value = autor;
    document.getElementById('livro-preco').value = preco;
    document.getElementById('livro-estoque').value = estoque;
}

// Inicializar carregamento das tabelas
carregarProdutos();
carregarLivros();