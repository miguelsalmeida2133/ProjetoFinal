class FormManager {
    constructor(cardManager) {
        this.cardManager = cardManager;
        this.formulario = document.getElementById('form-cadastro');
        this.formulario.addEventListener('submit', (event) => this.cadastrarUsuario(event));
    }

    cadastrarUsuario(event) {
        event.preventDefault();

        const nome = this.formulario.nome.value;
        const email = this.formulario.email.value;
        const idade = this.formulario.idade.value;
        const cargo = this.formulario.cargo.value;

        if (!nome || !email || !idade || !cargo) {
            alert("Todos os campos são obrigatórios!");
            return;
        }

        const usuario = { nome, email, idade, cargo };
        this.cardManager.adicionarUsuario(usuario);

        this.formulario.reset();
    }
}
