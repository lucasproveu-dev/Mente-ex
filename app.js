// =====================
// ESTADO
// =====================
let notas = JSON.parse(localStorage.getItem("notas")) || [];
let metas = JSON.parse(localStorage.getItem("metas")) || [];
let habitos = JSON.parse(localStorage.getItem("habitos")) || [];

// =====================
// NAVEGAÇÃO
// =====================
function trocarPagina(paginaId, el) {
  document.querySelectorAll(".pagina").forEach(p => p.style.display = "none");
  document.getElementById(paginaId).style.display = "block";

  document.querySelectorAll("li").forEach(i => i.classList.remove("active"));
  el.classList.add("active");

  document.getElementById("tituloPagina").innerText = el.innerText;
}

// =====================
// NOTAS
// =====================
function salvarNota() {

  let texto = inputNota.value.trim();

  let data = notaData.value;

  if (!texto) return;

  notas.push({
    texto,
    data
  });

  localStorage.setItem("notas", JSON.stringify(notas));

  inputNota.value = "";
  notaData.value = "";

  atualizarNotas();
  atualizarDashboard();

}

function atualizarNotas() {

  listaNotas.innerHTML = "";

  if (notas.length === 0) {

    listaNotas.innerHTML = `
    
      <div class="emptyState">

        <h3>📝 Nenhuma nota criada</h3>

        <p>
          Crie sua primeira anotação.
        </p>

      </div>

    `;

    return;
  }

  notas.forEach((n, i) => {

    let li = document.createElement("li");

    li.innerHTML = `
    
      <div class="notaCard">

        <div class="notaTexto">
          ${n.texto}
        </div>

        <small>
          📅 ${n.data || "Sem data"}
        </small>

        <div class="notaAcoes">

          <button onclick="editarNota(${i})">✏️</button>

          <button onclick="removerNota(${i})">❌</button>

        </div>

      </div>

    `;

    listaNotas.appendChild(li);

  });

}

function removerNota(i) {
  notas.splice(i,1);
  localStorage.setItem("notas", JSON.stringify(notas));
  atualizarNotas();
}

function editarNota(i) {
  let novo = prompt("Editar nota:", notas[i]);

  if (novo) {
    notas[i] = novo;
    localStorage.setItem("notas", JSON.stringify(notas));
    atualizarNotas();
  }
}

// =====================
// METAS
// =====================
function criarMeta() {
  let texto = metaTexto.value.trim();
  let total = parseInt(metaTotal.value);
  let prazo = metaPrazo.value;

  if (!texto || isNaN(total) || total <= 0) {
    alert("Preencha corretamente!");
    return;
  }

  metas.push({
    texto,
    total,
    progresso: 0,
    prazo
  });

  localStorage.setItem("metas", JSON.stringify(metas));

  metaTexto.value = "";
  metaTotal.value = "";
  metaPrazo.value = "";

  atualizarMetas();
  atualizarDashboard();
}

function atualizarMetas() {
  listaMetas.innerHTML = "";
if (metas.length === 0) {

  listaMetas.innerHTML = `
  
    <div class="emptyState">

      <h3>🎯 Nenhuma meta criada</h3>

      <p>
        Comece criando sua primeira meta.
      </p>

    </div>

  `;

  return;
}
  metas.forEach((m, i) => {

    let porcentagem = Math.floor((m.progresso / m.total) * 100);

    // STATUS
    let statusClass = "ok";
    let statusTexto = "Em andamento";

    if (m.progresso >= m.total) {
      statusClass = "ok";
      statusTexto = "Concluída";
    } else if (m.prazo) {
      let hoje = new Date();
      let prazo = new Date(m.prazo);

      if (hoje > prazo) {
        statusClass = "late";
        statusTexto = "Atrasada";
      } else {
        statusClass = "warn";
        statusTexto = "No prazo";
      }
    }

    let li = document.createElement("li");

    li.innerHTML = `
      <div class="metaCard">

        <div class="metaHeader">
          <strong>${m.texto}</strong>
          <span class="status ${statusClass}">${statusTexto}</span>
        </div>

        <div class="barraMeta">
          <div style="width:${porcentagem}%"></div>
        </div>

        <p>${porcentagem}% (${m.progresso}/${m.total})</p>

        <small>Prazo: ${m.prazo || "Sem prazo"}</small>

        <div class="metaAcoes">
          <button onclick="progressoMeta(${i})">+</button>
          <button onclick="diminuirMeta(${i})">-</button>
          <button onclick="editarMeta(${i})">✏️</button>
          <button onclick="removerMeta(${i})">❌</button>
        </div>

      </div>
    `;

    listaMetas.appendChild(li);
  });
}

function progressoMeta(i) {
  metas[i].progresso++;
  localStorage.setItem("metas", JSON.stringify(metas));
  atualizarMetas();
}

// =====================
// HÁBITOS
// =====================
function criarHabito() {

  let texto = habitoTexto.value.trim();

  let data = habitoData.value;

  if (!texto) return;

  habitos.push({
    texto,
    data,
    dias: 0,
    ultimaData: null
  });

  localStorage.setItem("habitos", JSON.stringify(habitos));

  habitoTexto.value = "";
  habitoData.value = "";

  atualizarHabitos();
  atualizarDashboard();

}

function atualizarHabitos() {

  listaHabitos.innerHTML = "";

  if (habitos.length === 0) {

    listaHabitos.innerHTML = `
    
      <div class="emptyState">

        <h3>🔥 Nenhum hábito criado</h3>

        <p>
          Comece criando um novo hábito.
        </p>

      </div>

    `;

    return;
  }

  habitos.forEach((h, i) => {

    let li = document.createElement("li");

    li.innerHTML = `
    
      <div class="habitoCard">

        <div class="habitoHeader">

          <strong>${h.texto}</strong>

          <span class="streak">
            🔥 ${h.dias} dias
          </span>

        </div>

        <small>
          📅 ${h.data || "Sem data"}
        </small>

        <div class="habitoAcoes">

          <button onclick="marcarHabito(${i})">✅</button>

          <button onclick="removerHabito(${i})">❌</button>

        </div>

      </div>

    `;

    listaHabitos.appendChild(li);

  });

}
function marcarHabito(i) {
  let hoje = new Date().toDateString();

  if (habitos[i].ultimaData === hoje) return;

  let ontem = new Date();
  ontem.setDate(ontem.getDate() - 1);

  if (habitos[i].ultimaData === ontem.toDateString()) {
    habitos[i].dias++;
  } else {
    habitos[i].dias = 1;
  }

  habitos[i].ultimaData = hoje;

  localStorage.setItem("habitos", JSON.stringify(habitos));
  atualizarHabitos();
}

// =====================
// DASHBOARD
// =====================
function atualizarDashboard() {

  let totalNotas = notas.length;
  let totalMetas = metas.length;
  let totalHabitos = habitos.length;

  document.getElementById("totalNotas").innerText = totalNotas;
  document.getElementById("totalMetas").innerText = totalMetas;
  document.getElementById("totalHabitos").innerText = totalHabitos;

  let metasConcluidas = metas.filter(m => m.progresso >= m.total).length;

  let progresso = metas.length === 0 ? 0 : (metasConcluidas / metas.length) * 100;

  document.getElementById("barraProgresso").style.width = progresso + "%";
}
// =====================
// INIT
// =====================
function iniciar() {
  atualizarNotas();
  atualizarMetas();
  atualizarHabitos();
  atualizarDashboard();
}

iniciar();

function diminuirMeta(i) {
  if (metas[i].progresso > 0) {
    metas[i].progresso--;
  }

  localStorage.setItem("metas", JSON.stringify(metas));
  atualizarMetas();
}

function removerMeta(i) {
  metas.splice(i, 1);

  localStorage.setItem("metas", JSON.stringify(metas));
  atualizarMetas();
  atualizarDashboard();
}

function editarMeta(i) {
  let novoTexto = prompt("Editar meta:", metas[i].texto);
  let novoTotal = prompt("Novo total:", metas[i].total);

  if (novoTexto && novoTotal) {
    metas[i].texto = novoTexto;
    metas[i].total = parseInt(novoTotal);
  }

  localStorage.setItem("metas", JSON.stringify(metas));
  atualizarMetas();
}

function removerHabito(i) {

  habitos.splice(i, 1);

  localStorage.setItem("habitos", JSON.stringify(habitos));

  atualizarHabitos();

  atualizarDashboard();

}