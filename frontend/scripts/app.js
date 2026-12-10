
const API_URL = "http://localhost:3000/api/times";
const MODALIDADES_URL = "http://localhost:3000/api/modalidades";
const AUTH_URL = "http://localhost:3000/auth";
const PARTIDAS_URL = "http://localhost:3000/api/partidas";
const CLASSIFICACAO_URL = "http://localhost:3000/api/classificacao";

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
const formPartidaSection = document.getElementById("form-partida-section");
const formJogadorSection = document.getElementById("form-jogador-section");
const formularioJogador = document.getElementById("form-jogador");
const mensagemJogador = document.getElementById("mensagem-jogador");
const selectTimeJogador = document.getElementById("time-jogador");
const formEditarJogadorSection = document.getElementById("form-editar-jogador-section");
const formularioEditarJogador = document.getElementById("form-selecionar-jogador");
const selectTimeEditarJogador = document.getElementById("time-editar-jogador");
const selectJogadorEditar = document.getElementById("jogador-editar");
const camposEdicaoJogador = document.getElementById("campos-edicao-jogador");
const mensagemEditarJogador = document.getElementById("mensagem-editar-jogador");
let jogadorSelecionadoEdicao = null;
const formularioPartida = document.getElementById("form-partida");
const mensagemPartida = document.getElementById("mensagem-partida");
const listaPartidas = document.getElementById("lista-partidas");
const tabelaClassificacao = document.getElementById("tabela-classificacao");
const selectMandante = document.getElementById("mandante");
const selectVisitante = document.getElementById("visitante");
const filtroRodada = document.getElementById("filtro-rodada");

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
        await listarPartidas();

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
    formPartidaSection.hidden = !(autenticado && usuarioAtual.papel === "admin");
    formJogadorSection.hidden = !autenticado;
    formEditarJogadorSection.hidden = !autenticado;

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
        await carregarTimesPartida();

        listaTimes.innerHTML = "";

        if (times.length === 0) {
            listaTimes.innerHTML = "<p>Nenhum time cadastrado.</p>";
            return;
        }

        for (const time of times) {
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

            let jogadoresHTML = "";

            try {
                const respostaJogadores = await fetch(
                    `${API_URL}/${time.id}/jogadores`,
                    {
                        credentials: "include"
                    }
                );

                if (!respostaJogadores.ok) {
                    throw new Error("Não foi possível carregar os jogadores.");
                }

                const jogadores = await respostaJogadores.json();

                if (jogadores.length === 0) {
                    jogadoresHTML = "<p>Nenhum jogador cadastrado.</p>";
                } else {
                    jogadoresHTML = jogadores.map(jogador => `
                        <div class="jogador">
                            <p>
                                <strong>${escapar(jogador.nome)}</strong>
                                - Nº ${escapar(jogador.numero)}
                                - ${escapar(jogador.posicao)}
                            </p>
                        </div>
                    `).join("");
                }

            } catch (erro) {
                jogadoresHTML = "<p>Não foi possível carregar os jogadores.</p>";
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

                    <h4>Jogadores</h4>
                    ${jogadoresHTML}

                    ${botoes}
                </div>
            `;
        }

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
        await carregarTimesPartida();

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
        await listarPartidas();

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
        limparEdicaoJogador();

        formulario.reset();
        atualizarInterface();

        mensagem.textContent = "Você saiu da sua conta.";

        await listarTimes();
        await listarPartidas();

    } catch (erro) {
        mensagem.textContent = erro.message;
    }
});

filtroModalidade.addEventListener("change", listarTimes);

async function carregarTimesPartida() {
    const resposta = await fetch(API_URL, { credentials: "include" });
    if (!resposta.ok) return;
    const times = await resposta.json();
    const opcoes = '<option value="">Selecione</option>' + times.map(time =>
        `<option value="${time.id}">${escapar(time.nome)}</option>`
    ).join("");
    selectMandante.innerHTML = opcoes;
    selectVisitante.innerHTML = opcoes;
    selectTimeJogador.innerHTML = opcoes;
    selectTimeEditarJogador.innerHTML = opcoes;
}

async function listarPartidas() {
    try {
        const url = filtroRodada.value
            ? `${PARTIDAS_URL}?rodada=${encodeURIComponent(filtroRodada.value)}`
            : PARTIDAS_URL;
        const resposta = await fetch(url, { credentials: "include" });
        const dados = await resposta.json();
        if (!resposta.ok) throw new Error(dados.erro || "Não foi possível carregar as partidas.");
        if (!dados.length) {
            listaPartidas.innerHTML = "<p>Nenhuma partida encontrada.</p>";
            return;
        }
        listaPartidas.innerHTML = dados.map(partida => `
            <div class="time">
                <h3>Rodada ${partida.rodada}</h3>
                <p>${escapar(partida.mandante)} x ${escapar(partida.visitante)}</p>
                <p>Data: ${escapar(partida.data)}</p>
                <p>${partida.status === "finalizada"
                    ? `Resultado: ${partida.golsMandante} x ${partida.golsVisitante}`
                    : "Partida agendada"}</p>
                ${usuarioAtual && usuarioAtual.papel === "admin" && partida.status !== "finalizada"
                    ? `<form onsubmit="registrarResultado(event, ${partida.id})">
                        <input type="number" min="0" name="golsMandante" placeholder="Gols mandante" required>
                        <input type="number" min="0" name="golsVisitante" placeholder="Gols visitante" required>
                        <button type="submit">Registrar resultado</button>
                       </form>` : ""}
            </div>
        `).join("");
    } catch (erro) {
        listaPartidas.textContent = erro.message;
    }
}

async function registrarResultado(evento, id) {
    evento.preventDefault();
    const formularioResultado = evento.currentTarget;
    const dados = {
        golsMandante: Number(formularioResultado.golsMandante.value),
        golsVisitante: Number(formularioResultado.golsVisitante.value)
    };
    try {
        const resposta = await fetch(`${PARTIDAS_URL}/${id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify(dados)
        });
        const resultado = await resposta.json();
        if (!resposta.ok) throw new Error(resultado.erro || "Não foi possível registrar o resultado.");
        mensagemPartida.textContent = resultado.mensagem;
        await listarPartidas();
        await listarClassificacao();
    } catch (erro) {
        mensagemPartida.textContent = erro.message;
    }
}

async function listarClassificacao() {
    try {
        const resposta = await fetch(CLASSIFICACAO_URL, { credentials: "include" });
        const times = await resposta.json();
        if (!resposta.ok) throw new Error(times.erro || "Não foi possível carregar a classificação.");
        tabelaClassificacao.innerHTML = `
            <table><thead><tr><th>Pos.</th><th>Time</th><th>Pontos</th><th>Saldo de gols</th></tr></thead>
            <tbody>${times.map((time, indice) => `
                <tr><td>${indice + 1}</td><td>${escapar(time.time)}</td><td>${time.pontos}</td><td>${time.saldoGols}</td></tr>
            `).join("")}</tbody></table>`;
    } catch (erro) {
        tabelaClassificacao.textContent = erro.message;
    }
}

function limparEdicaoJogador(limparTime = true) {
    jogadorSelecionadoEdicao = null;

    // Limpa apenas a seleção do jogador e os campos de edição.
    // Não use formularioEditarJogador.reset() aqui: ele também limpa o time
    // selecionado e impede o carregamento dos jogadores daquele time.
    if (limparTime) {
        selectTimeEditarJogador.value = "";
    }

    selectJogadorEditar.innerHTML = '<option value="">Selecione primeiro um time</option>';
    selectJogadorEditar.disabled = true;
    camposEdicaoJogador.hidden = true;
    document.getElementById("nome-editar-jogador").value = "";
    document.getElementById("numero-editar-jogador").value = "";
    document.getElementById("posicao-editar-jogador").value = "";
    mensagemEditarJogador.textContent = "";
}

selectTimeEditarJogador.addEventListener("change", async () => {
    // Preserva o time escolhido para poder buscar seus jogadores.
    limparEdicaoJogador(false);
    const timeId = selectTimeEditarJogador.value;
    if (!timeId) return;

    try {
        const resposta = await fetch(`${API_URL}/${timeId}/jogadores`, {
            credentials: "include"
        });
        const jogadores = await resposta.json();
        if (!resposta.ok) {
            throw new Error(jogadores.erro || "Não foi possível carregar os jogadores.");
        }

        selectJogadorEditar.innerHTML = '<option value="">Selecione um jogador</option>' +
            jogadores.map(jogador =>
                `<option value="${jogador.id}">${escapar(jogador.nome)} - Nº ${escapar(jogador.numero)}</option>`
            ).join("");
        selectJogadorEditar.disabled = jogadores.length === 0;

        if (jogadores.length === 0) {
            mensagemEditarJogador.textContent = "Esse time ainda não possui jogadores cadastrados.";
        }
    } catch (erro) {
        mensagemEditarJogador.textContent = erro.message;
    }
});

selectJogadorEditar.addEventListener("change", async () => {
    const jogadorId = Number(selectJogadorEditar.value);
    const timeId = Number(selectTimeEditarJogador.value);
    if (!jogadorId || !timeId) {
        camposEdicaoJogador.hidden = true;
        jogadorSelecionadoEdicao = null;
        return;
    }

    try {
        const resposta = await fetch(`${API_URL}/${timeId}/jogadores`, {
            credentials: "include"
        });
        const jogadores = await resposta.json();
        if (!resposta.ok) {
            throw new Error(jogadores.erro || "Não foi possível buscar o jogador.");
        }

        const jogador = jogadores.find(item => Number(item.id) === jogadorId);
        if (!jogador) throw new Error("Jogador não encontrado.");

        jogadorSelecionadoEdicao = { timeId, jogadorId };
        document.getElementById("nome-editar-jogador").value = jogador.nome;
        document.getElementById("numero-editar-jogador").value = jogador.numero;
        document.getElementById("posicao-editar-jogador").value = jogador.posicao;
        camposEdicaoJogador.hidden = false;
        mensagemEditarJogador.textContent = `Editando ${jogador.nome}.`;
    } catch (erro) {
        camposEdicaoJogador.hidden = true;
        mensagemEditarJogador.textContent = erro.message;
    }
});

formularioEditarJogador.addEventListener("submit", async evento => {
    evento.preventDefault();
    if (!jogadorSelecionadoEdicao) return;

    const dados = {
        nome: document.getElementById("nome-editar-jogador").value.trim(),
        numero: Number(document.getElementById("numero-editar-jogador").value),
        posicao: document.getElementById("posicao-editar-jogador").value.trim()
    };

    try {
        const { timeId, jogadorId } = jogadorSelecionadoEdicao;
        const resposta = await fetch(`${API_URL}/${timeId}/jogadores/${jogadorId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify(dados)
        });
        const resultado = await resposta.json();
        if (!resposta.ok) {
            throw new Error(resultado.erro || "Não foi possível atualizar o jogador.");
        }

        mensagemEditarJogador.textContent = "Jogador atualizado com sucesso!";
        limparEdicaoJogador();
        await listarTimes();
        selectTimeEditarJogador.value = String(timeId);
        selectTimeEditarJogador.dispatchEvent(new Event("change"));
    } catch (erro) {
        mensagemEditarJogador.textContent = erro.message;
    }
});

document.getElementById("cancelar-edicao-jogador").addEventListener("click", limparEdicaoJogador);

formularioJogador.addEventListener("submit", async evento => {
    evento.preventDefault();

    const timeId = Number(selectTimeJogador.value);
    const dados = {
        nome: document.getElementById("nome-jogador").value.trim(),
        numero: Number(document.getElementById("numero-jogador").value),
        posicao: document.getElementById("posicao-jogador").value.trim()
    };

    try {
        const resposta = await fetch(`${API_URL}/${timeId}/jogadores`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify(dados)
        });
        const resultado = await resposta.json();

        if (!resposta.ok) {
            throw new Error(resultado.erro || "Não foi possível cadastrar o jogador.");
        }

        mensagemJogador.textContent = "Jogador cadastrado com sucesso!";
        formularioJogador.reset();
        await listarTimes();
        await carregarTimesPartida();
    } catch (erro) {
        mensagemJogador.textContent = erro.message;
    }
});

formularioPartida.addEventListener("submit", async evento => {
    evento.preventDefault();
    const dados = {
        mandanteId: Number(selectMandante.value),
        visitanteId: Number(selectVisitante.value),
        rodada: Number(document.getElementById("rodada").value),
        data: document.getElementById("data-partida").value
    };
    try {
        const resposta = await fetch(PARTIDAS_URL, {
            method: "POST", headers: { "Content-Type": "application/json" },
            credentials: "include", body: JSON.stringify(dados)
        });
        const resultado = await resposta.json();
        if (!resposta.ok) throw new Error(resultado.erro || "Não foi possível cadastrar a partida.");
        mensagemPartida.textContent = "Partida cadastrada com sucesso!";
        formularioPartida.reset();
        await listarPartidas();
    } catch (erro) {
        mensagemPartida.textContent = erro.message;
    }
});

filtroRodada.addEventListener("change", listarPartidas);

listarModalidades();
carregarTimesPartida();
listarPartidas();
listarClassificacao();
verificarSessao();
