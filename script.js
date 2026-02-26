class Voo {
    constructor(codigo, origem, destino, horario) {
        this.codigo = codigo;
        this.origem = origem;
        this.destino = destino;
        this.horario = horario;
        this.status = "No Pátio";
        this.altitude = 0;
    }

    // O método principal que "conversa" com o HTML
    atualizarTela() {
        // Buscamos os elementos do HTML e preenchemos com os dados do objeto (this)
        document.getElementById("info-codigo").innerText = this.codigo;
        document.getElementById("info-rota").innerText = `${this.origem} ✈️ ${this.destino}`;
        document.getElementById("info-status").innerText = this.status;
        document.getElementById("info-altitude").innerText = `${this.altitude}m`;
        document.getElementById("info-horario").innerText = this.horario;

        const aviaoElemento = document.getElementById("aviao");
        const statusTexto = document.getElementById("info-status");

        // Lógica visual baseada no status
        if (this.status === "Em voo") {
            aviaoElemento.style.bottom = "120px";
            aviaoElemento.style.left = "70%";
            statusTexto.style.color = "#4ecca3"; // Verde neon
        } else {
            aviaoElemento.style.bottom = "10px";
            aviaoElemento.style.left = "10%";
            statusTexto.style.color = "#e94560"; // Vermelho
        }
    }

    decolar() {
        this.status = "Em voo";
        this.altitude = 11000;
        this.atualizarTela();
    }

    pousar() {
        this.status = "Pousado";
        this.altitude = 0;
        this.atualizarTela();
    }

    mudarHorario() {
        const novoHorario = prompt("Digite o novo horário (ex: 14:30):");
        if (novoHorario) {
            this.horario = novoHorario;
            this.atualizarTela();
        }
    }
}

// CRIANDO O OBJETO (Instanciando a classe)
const meuVoo = new Voo("Bis 14", "Fenda do Bikini", "Madagascar", "09:10");

// Executa a primeira atualização para mostrar os dados iniciais
meuVoo.atualizarTela();