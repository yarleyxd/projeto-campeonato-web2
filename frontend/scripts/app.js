const API_URL = "http://localhost:3000/api/times";
const MODALIDADES_URL = "http://localhost:3000/api/modalidades";

let timeEditando = null;

const formulario = document.getElementById("form-time");
const listaTimes = document.getElementById("lista-times");
const mensagem = document.getElementById("mensagem");
const selectModalidade = document.getElementById("modalidade");
const filtroModalidade = document.getElementById("filtro-modalidade");

function escapar(texto) {
    return String(texto)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}

async function listarModalidades() {
    try {
        const resposta = await fetch(MODALIDADES_URL);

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
            ? `${API_URL}?modalidade=${filtroModalidade.value}`
            : API_URL;

        const resposta = await fetch(url);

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
                    <button onclick="editarTime(${time.id})">Editar</button>
                    <button onclick="excluirTime(${time.id})">Excluir</button>
                </div>
            `;
        });

    } catch (erro) {
        listaTimes.innerHTML = `<p>${escapar(erro.message)}</p>`;
    }
}

async function editarTime(id) {
    try {
        const resposta = await fetch(`${API_URL}/${id}`);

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
            method: "DELETE"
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

filtroModalidade.addEventListener("change", listarTimes);
listarModalidades();
listarTimes();