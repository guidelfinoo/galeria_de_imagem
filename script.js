let indice = 0;
    const imagens = ['https://www.gastronomia.com.br/wp-content/uploads/2023/07/comida-brasileira-10-pratos-tipicos-famosos-do-brasil.jpg',
        'https://hotelrouxinol.com.br/wp-content/uploads/2018/11/253781-5-pratos-da-culinaria-de-santa-catarina-que-voce-deve-provar.jpg',
        'https://cdn.deliway.com.br/blog/base/c57/abe/86d/prato-tipico-espanhol.jpg',
        'https://s2-receitas.glbimg.com/Wluyr5DXNN95AhYJwrd8UxMOHlw=/0x0:1366x768/984x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_1f540e0b94d8437dbbc39d567a1dee68/internal_photos/bs/2025/7/a/jwmNsPTP2mFc47s4L0tg/bife-ao-molho-acebolado-com-tomate.jpg',
        'https://blog.bartzmoveis.com.br/wp-content/uploads/prato-com-diversas-pecas-comida-japonesa.jpg'
    ];
    const slide = document.getElementById("slide");
    const thumbs = document.querySelectorAll(".thumb");

    function mostrar(n) {
      indice = n;
      slide.src = imagens[indice];
      thumbs.forEach(t => t.classList.remove("active"));
      thumbs[indice].classList.add("active");
    }

    function mudar(direcao) {
      indice = (indice + direcao + imagens.length) % imagens.length;
      mostrar(indice);
    }

    mostrar(0); // começa com a primeira imagem

    // ===== MOSTRAR LARGURA DA TELA =====
    const largura = document.querySelector('#largura-tela');

    function atualizarLargura() {
      largura.textContent = "Largura da tela: " + window.innerWidth + "px";
    }

    window.addEventListener('resize', atualizarLargura);
    document.addEventListener('DOMContentLoaded', atualizarLargura);