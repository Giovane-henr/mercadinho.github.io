// ================================================
//  SUPERMERCADO RUSSO — app.js  (versão POO)
// ================================================

var SENHA_ADM = 'russo123';

var SECOES = [
  {
    id: 'hortifruti', label: 'hortifruti', tipo: 'produto',
    itens: [
      { nome: 'Cenoura',   sub: 'por kg',  preco: 'R$4,99/KG',  emoji: '🥕' },
      { nome: 'Alho-poró', sub: 'por kg',  preco: 'R$7,99/KG',  emoji: '🧅' },
      { nome: 'Repolho',   sub: 'por kg',  preco: 'R$3,99/KG',  emoji: '🥬' },
      { nome: 'Tomate',    sub: 'por kg',  preco: 'R$5,99/KG',  emoji: '🍅' },
      { nome: 'Brócolis',  sub: 'por kg',  preco: 'R$8,99/KG',  emoji: '🥦' },
      { nome: 'Pepino',    sub: 'por kg',  preco: 'R$3,49/KG',  emoji: '🥒' },
      { nome: 'Alface',    sub: 'unidade', preco: 'R$2,99/UN',  emoji: '🥗' },
      { nome: 'Cebola',    sub: 'por kg',  preco: 'R$4,49/KG',  emoji: '🧅' },
      { nome: 'Batata',    sub: 'por kg',  preco: 'R$3,99/KG',  emoji: '🥔' },
    ]
  },
  {
    id: 'frutas', label: 'Frutas', tipo: 'produto',
    itens: [
      { nome: 'Maçã',     sub: 'por kg',  preco: 'R$8,99/KG',  emoji: '🍎' },
      { nome: 'Banana',   sub: 'por kg',  preco: 'R$3,99/KG',  emoji: '🍌' },
      { nome: 'Uva',      sub: 'por kg',  preco: 'R$14,99/KG', emoji: '🍇' },
      { nome: 'Morango',  sub: 'bandeja', preco: 'R$9,99/BD',  emoji: '🍓' },
      { nome: 'Melancia', sub: 'unidade', preco: 'R$19,99/UN', emoji: '🍉' },
      { nome: 'Abacaxi',  sub: 'unidade', preco: 'R$6,99/UN',  emoji: '🍍' },
      { nome: 'Manga',    sub: 'por kg',  preco: 'R$7,49/KG',  emoji: '🥭' },
      { nome: 'Laranja',  sub: 'por kg',  preco: 'R$4,99/KG',  emoji: '🍊' },
    ]
  },
  {
    id: 'carnes', label: 'Carnes', tipo: 'produto',
    itens: [
      { nome: 'Picanha',  sub: 'por kg', preco: 'R$79,99/KG', emoji: '🥩' },
      { nome: 'Frango',   sub: 'por kg', preco: 'R$14,99/KG', emoji: '🍗' },
      { nome: 'Costela',  sub: 'por kg', preco: 'R$39,99/KG', emoji: '🍖' },
      { nome: 'Linguiça', sub: 'por kg', preco: 'R$24,99/KG', emoji: '🌭' },
      { nome: 'Peixe',    sub: 'por kg', preco: 'R$29,99/KG', emoji: '🐟' },
      { nome: 'Camarão',  sub: 'por kg', preco: 'R$49,99/KG', emoji: '🦐' },
    ]
  },
  {
    id: 'padaria', label: 'padaria', tipo: 'produto',
    itens: [
      { nome: 'Pão Francês',     sub: 'por kg',  preco: 'R$12,99/KG', emoji: '🥖' },
      { nome: 'Croissant',       sub: 'unidade', preco: 'R$4,99/UN',  emoji: '🥐' },
      { nome: 'Bolo de cenoura', sub: 'fatia',   preco: 'R$7,99/FT',  emoji: '🎂' },
      { nome: 'Rosca',           sub: 'unidade', preco: 'R$8,99/UN',  emoji: '🍩' },
      { nome: 'Pão de queijo',   sub: 'pacote',  preco: 'R$11,99/PC', emoji: '🧀' },
      { nome: 'Baguete',         sub: 'unidade', preco: 'R$5,49/UN',  emoji: '🥖' },
    ]
  },
  {
    id: 'bebidas', label: 'Bebidas', tipo: 'produto',
    itens: [
      { nome: 'Suco de Laranja', sub: '1 litro',    preco: 'R$8,99/L',   emoji: '🧃' },
      { nome: 'Refrigerante',    sub: '2 litros',   preco: 'R$7,99/UN',  emoji: '🥤' },
      { nome: 'Água Mineral',    sub: '500ml',      preco: 'R$2,49/UN',  emoji: '💧' },
      { nome: 'Cerveja',         sub: '350ml lata', preco: 'R$4,99/UN',  emoji: '🍺' },
      { nome: 'Vinho Tinto',     sub: '750ml',      preco: 'R$34,99/UN', emoji: '🍷' },
      { nome: 'Leite',           sub: '1 litro',    preco: 'R$4,99/L',   emoji: '🥛' },
    ]
  },
  {
    id: 'outros', label: 'outros', tipo: 'produto',
    itens: [
      { nome: 'Arroz',    sub: '5kg',   preco: 'R$22,99/SC', emoji: '🍚' },
      { nome: 'Feijão',   sub: '1kg',   preco: 'R$8,99/KG',  emoji: '🫘' },
      { nome: 'Macarrão', sub: '500g',  preco: 'R$3,99/PC',  emoji: '🍝' },
      { nome: 'Azeite',   sub: '500ml', preco: 'R$24,99/UN', emoji: '🫙' },
      { nome: 'Sal',      sub: '1kg',   preco: 'R$2,99/KG',  emoji: '🧂' },
      { nome: 'Açúcar',   sub: '1kg',   preco: 'R$4,49/KG',  emoji: '🍬' },
    ]
  },
  {
    id: 'sala-b22', label: 'Sala B22', tipo: 'inventario',
    jsonFile: 'sala.json'
  }
];


// ================================================
//  CLASSE: Auth
// ================================================
class Auth {
  constructor() {
    this.logado = false;
  }

  // chamado após app existir
  iniciar() {
    document.getElementById('btn-login').addEventListener('click', function() {
      app.auth.abrirLogin();
    });
    document.getElementById('btn-logout').addEventListener('click', function() {
      app.auth.sair();
    });
    document.getElementById('login-form').addEventListener('submit', function(e) {
      e.preventDefault();
      app.auth.tentarLogin();
    });
    document.getElementById('login-fechar').addEventListener('click', function() {
      app.auth.fecharLogin();
    });
    document.getElementById('login-overlay').addEventListener('click', function() {
      app.auth.fecharLogin();
    });
  }

  abrirLogin() {
    document.getElementById('login-modal').style.display   = 'flex';
    document.getElementById('login-overlay').style.display = 'block';
    document.getElementById('login-senha').value           = '';
    document.getElementById('login-erro').style.display    = 'none';
  }

  fecharLogin() {
    document.getElementById('login-modal').style.display   = 'none';
    document.getElementById('login-overlay').style.display = 'none';
  }

  tentarLogin() {
    var digitado = document.getElementById('login-senha').value;
    if (digitado === SENHA_ADM) {
      this.logado = true;
      this.fecharLogin();
      this.aplicarEstado();
      app.mostrarSecao(app.secaoAtual.id);
    } else {
      document.getElementById('login-erro').style.display = 'block';
    }
  }

  sair() {
    this.logado = false;
    this.aplicarEstado();
    app.mostrarSecao(app.secaoAtual.id);
  }

  aplicarEstado() {
    var btnAdmNav = document.querySelector('.nav-tab--adm');
    if (this.logado) {
      document.getElementById('btn-login').style.display  = 'none';
      document.getElementById('btn-logout').style.display = 'inline-block';
      document.getElementById('label-usuario').textContent = '🔑 ADM';
      document.getElementById('label-usuario').className   = 'label-adm';
      if (btnAdmNav) { btnAdmNav.style.display = 'inline-block'; }
    } else {
      document.getElementById('btn-login').style.display  = 'inline-block';
      document.getElementById('btn-logout').style.display = 'none';
      document.getElementById('label-usuario').textContent = '👤 Cliente';
      document.getElementById('label-usuario').className   = 'label-cliente';
      if (btnAdmNav) { btnAdmNav.style.display = 'none'; }
    }
  }
}


// ================================================
//  CLASSE: Carrinho
// ================================================
class Carrinho {
  constructor() {
    this.contador = 0;
    this.elementoBadge = document.getElementById('cart-badge');
  }

  adicionar(botao) {
    this.contador++;
    this.elementoBadge.textContent = this.contador;
  }
}


// ================================================
//  CLASSE: Navegacao
// ================================================
class Navegacao {
  constructor() {
    this.elementoNav = document.getElementById('top-nav');
  }

  renderizar() {
    this.elementoNav.innerHTML = '';
    for (var i = 0; i < SECOES.length; i++) {
      var btn = document.createElement('button');
      btn.className   = 'nav-tab';
      btn.textContent = SECOES[i].label;
      btn.dataset.id  = SECOES[i].id;
      btn.addEventListener('click', function() { app.mostrarSecao(this.dataset.id); });
      this.elementoNav.appendChild(btn);
    }
    var btnAdm = document.createElement('button');
    btnAdm.className    = 'nav-tab nav-tab--adm';
    btnAdm.textContent  = '⚙️ ADM';
    btnAdm.style.display = 'none';
    btnAdm.addEventListener('click', function() { app.adm.abrir(); });
    this.elementoNav.appendChild(btnAdm);
  }

  marcarAtiva(idSecao) {
    var botoes = this.elementoNav.querySelectorAll('.nav-tab');
    for (var i = 0; i < botoes.length; i++) {
      if (botoes[i].classList.contains('nav-tab--adm')) { continue; }
      botoes[i].className = 'nav-tab';
      if (botoes[i].dataset.id === idSecao) { botoes[i].className = 'nav-tab active'; }
    }
  }
}


// ================================================
//  CLASSE: Grid
// ================================================
class Grid {
  constructor() {
    this.elementoGrid = document.getElementById('product-grid');
    this.icones = {
      'Eletrônico': '🖥️', 'Eletroeletrônico': '⚡', 'Elétrico': '🔌',
      'Acessório': '🔧', 'Adorno': '🗄️', 'Armazenamento': '💾', 'Móveis': '🪑'
    };
  }

  gerarCard(item, tipo) {
    var badge, sub, cssExtra, emoji;
    if (tipo === 'inventario') {
      badge    = '×' + item.quantidade;
      sub      = '📍 ' + (item.localizacao || '—');
      emoji    = this.icones[item.classificacao] || '📦';
      cssExtra = ' is-inventory';
    } else {
      badge    = item.preco;
      sub      = item.sub;
      emoji    = item.emoji;
      cssExtra = '';
    }
    var html = '<div class="card' + cssExtra + '">';
    html += '<div class="price-badge"><span class="price-val">' + badge + '</span></div>';
    html += '<div class="card-img">' + emoji + '</div>';
    html += '<div class="card-footer"><div class="card-info">';
    html += '<div class="card-name">' + item.nome + '</div>';
    html += '<div class="card-sub">' + sub + '</div>';
    html += '</div>';
    html += '<button class="add-btn" onclick="app.carrinho.adicionar(this)">+</button>';
    html += '</div></div>';
    return html;
  }

  renderizar(itens, tipo) {
    this.elementoGrid.innerHTML = '';
    for (var i = 0; i < itens.length; i++) {
      this.elementoGrid.innerHTML += this.gerarCard(itens[i], tipo);
    }
    if (tipo === 'produto' && app.auth.logado) {
      this.elementoGrid.innerHTML += this.gerarCardAdicionar();
    }
  }

  gerarCardAdicionar() {
    var html = '<div class="card card--add" onclick="app.adm.abrirDireto()">';
    html += '<div class="card-img">➕</div>';
    html += '<div class="card-footer"><div class="card-info">';
    html += '<div class="card-name">Adicionar item</div>';
    html += '<div class="card-sub">clique para cadastrar</div>';
    html += '</div></div></div>';
    return html;
  }

  carregarJson(jsonFile) {
    this.elementoGrid.innerHTML = '<div class="grid-msg">Carregando...</div>';
    fetch(jsonFile)
      .then(response => response.json())
      .then(data => { this.renderizar(data, 'inventario'); })
      .catch(error => {
        this.elementoGrid.innerHTML = '<div class="grid-msg">⚠️ Erro ao carregar JSON.</div>';
        console.error('Erro:', error);
      });
  }
}


// ================================================
//  CLASSE: Adm
// ================================================
class Adm {
  constructor() {
    this.modal   = document.getElementById('adm-modal');
    this.overlay = document.getElementById('adm-overlay');
  }

  // chamado após app existir
  iniciar() {
    document.getElementById('adm-fechar').addEventListener('click', function() {
      app.adm.fechar();
    });
    document.getElementById('adm-overlay').addEventListener('click', function() {
      app.adm.fechar();
    });
    document.getElementById('adm-form').addEventListener('submit', function(e) {
      e.preventDefault();
      app.adm.salvarItem();
    });
    document.getElementById('btn-ir-form').addEventListener('click', function() {
      app.adm.mostrarFormulario();
    });
    document.getElementById('btn-ir-lista').addEventListener('click', function() {
      app.adm.mostrarLista();
    });
  }

  abrir() {
    this.modal.style.display   = 'flex';
    this.overlay.style.display = 'block';
    this.mostrarLista();
  }

  abrirDireto() {
    this.modal.style.display   = 'flex';
    this.overlay.style.display = 'block';
    this.mostrarFormulario();
  }

  fechar() {
    this.modal.style.display   = 'none';
    this.overlay.style.display = 'none';
  }

  mostrarLista() {
    document.getElementById('adm-tela-lista').style.display = 'block';
    document.getElementById('adm-tela-form').style.display  = 'none';
    this.atualizarLista();
  }

  mostrarFormulario() {
    document.getElementById('adm-tela-lista').style.display = 'none';
    document.getElementById('adm-tela-form').style.display  = 'block';

    var select = document.getElementById('adm-secao');
    select.innerHTML = '';
    for (var i = 0; i < SECOES.length; i++) {
      if (SECOES[i].tipo !== 'produto') { continue; }
      var opt = document.createElement('option');
      opt.value = SECOES[i].id;
      opt.textContent = SECOES[i].label;
      select.appendChild(opt);
    }
    if (app.secaoAtual && app.secaoAtual.tipo === 'produto') {
      select.value = app.secaoAtual.id;
    }
    document.getElementById('adm-nome').value  = '';
    document.getElementById('adm-sub').value   = '';
    document.getElementById('adm-preco').value = '';
    document.getElementById('adm-emoji').value = '';
  }

  salvarItem() {
    var idSecao  = document.getElementById('adm-secao').value;
    var novoItem = {
      nome:  document.getElementById('adm-nome').value,
      sub:   document.getElementById('adm-sub').value,
      preco: document.getElementById('adm-preco').value,
      emoji: document.getElementById('adm-emoji').value || '📦'
    };
    for (var i = 0; i < SECOES.length; i++) {
      if (SECOES[i].id === idSecao) {
        SECOES[i].itens[SECOES[i].itens.length] = novoItem;
        break;
      }
    }
    if (app.secaoAtual && app.secaoAtual.id === idSecao) {
      app.grid.renderizar(app.secaoAtual.itens, 'produto');
    }
    this.fechar();
  }

  atualizarLista() {
    var lista = document.getElementById('adm-lista');
    lista.innerHTML = '';
    for (var i = 0; i < SECOES.length; i++) {
      var secao = SECOES[i];
      if (secao.tipo !== 'produto') { continue; }
      var titulo = document.createElement('p');
      titulo.className   = 'adm-secao-titulo';
      titulo.textContent = secao.label;
      lista.appendChild(titulo);
      for (var j = 0; j < secao.itens.length; j++) {
        var item  = secao.itens[j];
        var linha = document.createElement('div');
        linha.className = 'adm-linha';
        linha.innerHTML = item.emoji + ' <strong>' + item.nome + '</strong> — ' + item.preco;
        var btnEx = document.createElement('button');
        btnEx.className     = 'adm-excluir';
        btnEx.type          = 'button';
        btnEx.textContent   = '🗑️';
        btnEx.dataset.secao = i;
        btnEx.dataset.item  = j;
        btnEx.addEventListener('click', function() {
          app.adm.excluirItem(this.dataset.secao, this.dataset.item);
        });
        linha.appendChild(btnEx);
        lista.appendChild(linha);
      }
    }
  }

  excluirItem(iSecao, iItem) {
    var is = Number(iSecao);
    var ii = Number(iItem);
    var secao = SECOES[is];
    secao.itens.splice(ii, 1);
    this.atualizarLista();
    if (app.secaoAtual && app.secaoAtual.id === secao.id) {
      app.grid.renderizar(secao.itens, 'produto');
    }
  }
}


// ================================================
//  CLASSE: Supermercado
// ================================================
class Supermercado {
  constructor() {
    this.carrinho   = new Carrinho();
    this.navegacao  = new Navegacao();
    this.grid       = new Grid();
    this.adm        = new Adm();
    this.auth       = new Auth();
    this.secaoAtual = null;
  }

  // chamado após var app = new Supermercado()
  iniciar() {
    this.navegacao.renderizar();
    this.adm.iniciar();
    this.auth.iniciar();
    this.auth.aplicarEstado();
    this.mostrarSecao(SECOES[0].id);
  }

  mostrarSecao(idSecao) {
    this.navegacao.marcarAtiva(idSecao);
    for (var i = 0; i < SECOES.length; i++) {
      if (SECOES[i].id === idSecao) {
        this.secaoAtual = SECOES[i];
        break;
      }
    }
    if (this.secaoAtual.tipo === 'produto') {
      this.grid.renderizar(this.secaoAtual.itens, 'produto');
    } else {
      this.grid.carregarJson(this.secaoAtual.jsonFile);
    }
  }
}


// app é criado PRIMEIRO, depois iniciar() é chamado
// assim todos os listeners já podem referenciar app.xxx com segurança
var app = new Supermercado();
app.iniciar();
