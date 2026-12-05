
const API_URL = "http://localhost:3000/api/times";
const MODALIDADES_URL = "http://localhost:3000/api/modalidades";
const AUTH_URL = "http://localhost:3000/auth";

let timeEditando = null;
let usuarioAtual = null;

const formulario = document.getElementById("form-time");
const listaTimes = document.getElementById("lista-times");
const mensagem = document.getElementById("mensagem");
const selectModalidade = document.getElementById("modalidade");
const filtroModalidade = document.getElementById("filtro-modalidade");

const formularioLogin = document.getElementById("form-login");
const formularioRegistro = document.getElementById("form-registro");
const mensagemLogin = document.getElementById("mensagem-login");
const mensagemRegistro = document.getElementById("mensagem-registro");
const autenticacao = document.getElementById("autenticacao");
const usuarioLogado = document.getElementById("usuario-logado");
const dadosUsuario = document.getElementById("dados-usuario");
const botaoSair = document.getElementById("btn-sair");
const formTimeSection = document.getElementById("form-time-section");

function escapar(texto) {
    return String(texto)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}

async function verificarSessao() {
    try {
        const resposta = await fetch(`${AUTH_URL}/me`, {
            credentials: "include"
        });

        if (resposta.ok) {
            usuarioAtual = await resposta.json();
        } else {
            usuarioAtual = null;
        }

        atualizarInterface();
        await listarTimes();

    } catch (erro) {
        usuarioAtual = null;
        atualizarInterface();
        mensagem.textContent = "Não foi possível verificar a sessão.";
    }
}

function atualizarInterface() {
    const autenticado = usuarioAtual !== null;

    autenticacao.hidden = autenticado;
    usuarioLogado.hidden = !autenticado;
    formTimeSection.hidden = !autenticado;

    if (autenticado) {
        dadosUsuario.textContent =
            `Usuário: ${usuarioAtual.email} | Papel: ${usuarioAtual.papel}`;
    }
}

async function listarModalidades() {
    try {
        const resposta = await fetch(MODALIDADES_URL, {
            credentials: "include"
        });

        if (!resposta.ok) {
            throw new Error("Não foi possível carregar as modalidades.");
        }

        const modalidades = await resposta.json();

        modalidades.forEach(modalidade => {
            selectModalidade.innerHTML += `
                <option value="${modalidade.id}">
                    ${escapar(modalidade.nome)}
                </option>
            `;

            filtroModalidade.innerHTML += `
                <option value="${escapar(modalidade.nome)}">
                    ${escapar(modalidade.nome)}
                </option>
            `;
        });

    } catch (erro) {
        mensagem.textContent = erro.message;
    }
}

async function listarTimes() {
    try {
        const url = filtroModalidade.value
            ? `${API_URL}?modalidade=${encodeURIComponent(filtroModalidade.value)}`
            : API_URL;

        const resposta = await fetch(url, {
            credentials: "include"
        });

        if (!resposta.ok) {
            throw new Error("Não foi possível carregar os times.");
        }

        const times = await resposta.json();

        listaTimes.innerHTML = "";

        if (times.length === 0) {
            listaTimes.innerHTML = "<p>Nenhum time cadastrado.</p>";
            return;
        }

        times.forEach(time => {
            let botoes = "";

            if (usuarioAtual) {
                botoes += `
                    <button onclick="editarTime(${time.id})">Editar</button>
                `;
            }

            if (usuarioAtual && usuarioAtual.papel === "admin") {
                botoes += `
                    <button onclick="excluirTime(${time.id})">Excluir</button>
                `;
            }

            listaTimes.innerHTML += `
                <div class="time">
                    <h3>${escapar(time.nome)}</h3>
                    <p><strong>Cidade:</strong> ${escapar(time.cidade)}</p>
                    <p><strong>Fundação:</strong> ${escapar(time.fundacao)}</p>
                    <p><strong>Técnico:</strong> ${escapar(time.tecnico)}</p>
                    <p><strong>Modalidade:</strong> ${escapar(time.modalidade)}</p>
                    <p class="${time.ativo ? "ativo" : "inativo"}">
                        ${time.ativo ? "Ativo" : "Inativo"}
                    </p>
                    ${botoes}
                </div>
            `;
        });

    } catch (erro) {
        listaTimes.innerHTML = `<p>${escapar(erro.message)}</p>`;
    }
}

async function editarTime(id) {
    try {
        const resposta = await fetch(`${API_URL}/${id}`, {
            credentials: "include"
        });

        if (!resposta.ok) {
            throw new Error("Não foi possível buscar o time.");
        }

        const time = await resposta.json();

        timeEditando = id;
        mensagem.textContent = "Editando time: " + time.nome;

        document.getElementById("nome").value = time.nome;
        document.getElementById("cidade").value = time.cidade;
        document.getElementById("fundacao").value = time.fundacao;
        document.getElementById("tecnico").value = time.tecnico;
        document.getElementById("ativo").checked = Boolean(time.ativo);
        selectModalidade.value = time.modalidade_id;

    } catch (erro) {
        mensagem.textContent = erro.message;
    }
}

async function excluirTime(id) {
    if (!confirm("Deseja realmente excluir este time?")) {
        return;
    }

    try {
        const resposta = await fetch(`${API_URL}/${id}`, {
            method: "DELETE",
            credentials: "include"
        });

        if (!resposta.ok) {
            const dados = await resposta.json();
            throw new Error(dados.erro || "Não foi possível excluir o time.");
        }

        mensagem.textContent = "Time excluído com sucesso!";

        await listarTimes();

    } catch (erro) {
        mensagem.textContent = erro.message;
    }
}

formulario.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const novoTime = {
        nome: document.getElementById("nome").value.trim(),
        cidade: document.getElementById("cidade").value.trim(),
        fundacao: Number(document.getElementById("fundacao").value),
        tecnico: document.getElementById("tecnico").value.trim(),
        ativo: document.getElementById("ativo").checked,
        modalidade_id: Number(selectModalidade.value)
    };

    try {
        const resposta = await fetch(
            timeEditando ? `${API_URL}/${timeEditando}` : API_URL,
            {
                method: timeEditando ? "PUT" : "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include",
                body: JSON.stringify(novoTime)
            }
        );

        const dados = await resposta.json();

        if (!resposta.ok) {
            mensagem.textContent = dados.erro || "Não foi possível salvar o time.";
            return;
        }

        mensagem.textContent = timeEditando
            ? "Time atualizado com sucesso!"
            : "Time cadastrado com sucesso!";

        timeEditando = null;

        formulario.reset();
        document.getElementById("ativo").checked = true;

        await listarTimes();

    } catch (erro) {
        mensagem.textContent = "Não foi possível conectar à API.";
    }
});

formularioLogin.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const dados = {
        email: document.getElementById("email-login").value.trim(),
        senha: document.getElementById("senha-login").value
    };

    try {
        const resposta = await fetch(`${AUTH_URL}/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "include",
            body: JSON.stringify(dados)
        });

        const resultado = await resposta.json();

        if (!resposta.ok) {
            mensagemLogin.textContent = resultado.erro || "Não foi possível entrar.";
            return;
        }

        usuarioAtual = resultado;
        formularioLogin.reset();

        mensagem.textContent = "Login realizado com sucesso!";

        atualizarInterface();
        await listarTimes();

    } catch (erro) {
        mensagemLogin.textContent = "Não foi possível conectar à API.";
    }
});

formularioRegistro.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const dados = {
        email: document.getElementById("email-registro").value.trim(),
        senha: document.getElementById("senha-registro").value
    };

    try {
        const resposta = await fetch(`${AUTH_URL}/register`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "include",
            body: JSON.stringify(dados)
        });

        const resultado = await resposta.json();

        if (!resposta.ok) {
            mensagemRegistro.textContent =
                resultado.erro || "Não foi possível cadastrar o usuário.";
            return;
        }

        mensagemRegistro.textContent = "Cadastro realizado com sucesso! Faça login.";
        formularioRegistro.reset();

    } catch (erro) {
        mensagemRegistro.textContent = "Não foi possível conectar à API.";
    }
});

botaoSair.addEventListener("click", async () => {
    try {
        const resposta = await fetch(`${AUTH_URL}/logout`, {
            method: "POST",
            credentials: "include"
        });

        if (!resposta.ok) {
            throw new Error("Não foi possível encerrar a sessão.");
        }

        usuarioAtual = null;
        timeEditando = null;

        formulario.reset();
        atualizarInterface();

        mensagem.textContent = "Você saiu da sua conta.";

        await listarTimes();

    } catch (erro) {
        mensagem.textContent = erro.message;
    }
});

filtroModalidade.addEventListener("change", listarTimes);

listarModalidades();
listarTimes();
verificarSessao();
