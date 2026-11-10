import test from 'node:test';
import assert from 'node:assert/strict';
import {
  INITIAL_DIALOGUES,
  isPortraitOrientation,
  getSpeakerTheme,
  stepDialogue,
  calculateTrigRadar
} from './trigoverse.ts';

test('dialogue dataset has all 14 requested scenario entries', () => {
  assert.equal(INITIAL_DIALOGUES.length, 14);
  assert.equal(INITIAL_DIALOGUES[0].name, 'Mikael');
  assert.equal(INITIAL_DIALOGUES[3].effect, 'alert');
  assert.equal(INITIAL_DIALOGUES[3].name, 'SYSTEM');
  assert.equal(INITIAL_DIALOGUES[13].name, 'Kaela');
});

test('orientation detection properly identifies portrait vs landscape', () => {
  assert.equal(isPortraitOrientation(390, 844), true); // Phone portrait
  assert.equal(isPortraitOrientation(844, 390), false); // Phone landscape
  assert.equal(isPortraitOrientation(1920, 1080), false); // Desktop landscape
  assert.equal(isPortraitOrientation(1080, 1920), true); // Portrait monitor
});

test('getSpeakerTheme returns distinctive colors for characters', () => {
  const mikael = getSpeakerTheme('Mikael');
  assert.equal(mikael.color, '#06b6d4');
  assert.equal(mikael.role, 'AGEN OPERASI');

  const kaela = getSpeakerTheme('Kaela');
  assert.equal(kaela.color, '#ec4899');

  const jenderal = getSpeakerTheme('Jenderal');
  assert.equal(jenderal.color, '#eab308');

  const system = getSpeakerTheme('SYSTEM');
  assert.equal(system.color, '#ef4444');
});

test('stepDialogue advances dialogue or flags completion', () => {
  assert.deepEqual(stepDialogue(0, 14), { nextIndex: 1, isCompleted: false });
  assert.deepEqual(stepDialogue(12, 14), { nextIndex: 13, isCompleted: false });
  assert.deepEqual(stepDialogue(13, 14), { nextIndex: 13, isCompleted: true });
});

test('calculateTrigRadar calculates trigonometric angles and verifies fundamental identity', () => {
  const zero = calculateTrigRadar(0);
  assert.equal(zero.sin, 0);
  assert.equal(zero.cos, 1);
  assert.equal(zero.identityCheck, true);

  const ninety = calculateTrigRadar(90);
  assert.equal(ninety.sin, 1);
  assert.equal(ninety.cos, 0);
  assert.equal(ninety.tan, null);
  assert.equal(ninety.identityCheck, true);

  const thirty = calculateTrigRadar(30);
  assert.equal(thirty.sin, 0.5);
  assert.equal(thirty.identityCheck, true);
});
