import test from 'node:test';
import assert from 'node:assert/strict';
import { buildInitialPlan } from '../src/mentor.js';

test('buildInitialPlan creates a focused 20/80 study route', () => {
  const plan = buildInitialPlan({
    materias: 'Matemática, Biologia',
    objetivos: 'ENEM',
    provas: 'ENEM 2026',
    dificuldades: 'funções; interpretação',
    tempo: '2 horas',
    habilidades: 'programação',
  });

  assert.equal(plan.prioridade, 'Matemática');
  assert.match(plan.diagnostico[0], /ENEM/);
  assert.ok(plan.estrategia.essencial.some((item) => item.includes('Matemática')));
  assert.deepEqual(plan.pontosFracos, ['funções', 'interpretação']);
});
