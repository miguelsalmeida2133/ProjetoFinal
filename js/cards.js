class CardManager {
    constructor() {
        this.usuarios = [];
    }

    adicionarUsuario(usuario) {
        this.usuarios.push(usuario);
        this.exibirCards();
    }

    exibirCards() {
        const listaUsuarios = document.getElementById('lista-usuarios');
        listaUsuarios.innerHTML = '';

        this.usuarios.forEach((usuario, index) => {
            const card = document.createElement('div');
            card.classList.add('card');

            card.innerHTML = `
                <h3>${usuario.nome}</h3>
                <p>Email: ${usuario.email}</p>
                <p>Idade: ${usuario.idade}</p>
                <p>Cargo: ${usuario.cargo}</p>
                <button>Remover</button>
            `;

            card.ondblclick = () => this.removerCard(index);

            const btnRemover = card.querySelector('button');
            btnRemover.addEventListener('click', () => this.removerCard(index));

            listaUsuarios.appendChild(card);
        });
    }

    removerCard(index) {
        this.usuarios.splice(index, 1);
        this.exibirCards();
    }

    filtrarCards(filtro) {
        const cards = document.querySelectorAll('.card');
        cards.forEach(card => {
            const nome = card.querySelector('h3').textContent.toLowerCase();
            card.style.display = nome.includes(filtro.toLowerCase()) ? 'block' : 'none';
        });
    }
}
