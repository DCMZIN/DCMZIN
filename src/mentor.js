export function buildInitialPlan(profile) {
  const subjects = splitList(profile.materias);
  const weaknesses = splitList(profile.dificuldades);
  const primarySubject = subjects[0] || 'matéria prioritária';

  return {
    prioridade: primarySubject,
    diagnostico: [
      `Objetivo declarado: ${profile.objetivos || 'definir objetivo mensurável'}`,
      `Prazo/prova: ${profile.provas || 'registrar datas importantes'}`,
      `Tempo diário disponível: ${profile.tempo || 'definir janela fixa de estudo'}`,
    ],
    estrategia: {
      essencial: [
        `Revisar fundamentos de ${primarySubject}`,
        'Resolver questões curtas com correção imediata',
        'Registrar erros usando E1 a E6',
      ],
      importante: [
        'Criar flashcards dos conceitos que aparecerem nos erros',
        'Alternar teoria e exercícios em blocos de 25 minutos',
      ],
      complementar: [
        `Transformar ${profile.habilidades || 'uma habilidade'} em projeto demonstrável`,
      ],
    },
    acao5min: [
      'Abrir o material da prioridade do dia',
      'Explicar um conceito em voz alta pela Técnica de Feynman',
      'Resolver uma questão e classificar qualquer erro',
    ],
    pontosFracos: weaknesses,
  };
}

function splitList(value = '') {
  return value
    .split(/[,;\n]/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function renderList(items) {
  return `<ul>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>'"]/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    "'": '&#39;',
    '"': '&quot;',
  }[char]));
}

function renderPlan(plan) {
  return `
    <h3>Próxima prioridade: ${escapeHtml(plan.prioridade)}</h3>
    <h4>Diagnóstico</h4>${renderList(plan.diagnostico)}
    <h4>Estratégia 20/80</h4>
    <p><strong>Essencial</strong></p>${renderList(plan.estrategia.essencial)}
    <p><strong>Importante</strong></p>${renderList(plan.estrategia.importante)}
    <p><strong>Complementar</strong></p>${renderList(plan.estrategia.complementar)}
    <h4>Missão de 5 minutos</h4>${renderList(plan.acao5min)}
  `;
}

const form = typeof document === 'undefined' ? null : document.querySelector('#diagnostic-form');
const output = typeof document === 'undefined' ? null : document.querySelector('#plan-output');

if (form && output) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const profile = Object.fromEntries(new FormData(form).entries());
    output.classList.remove('empty');
    output.innerHTML = renderPlan(buildInitialPlan(profile));
  });
}
