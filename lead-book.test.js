import { test } from 'node:test';
import assert from 'node:assert/strict';
import { summarise, bySource, winRateBySource } from './lead-book.js';
import { SAMPLE_LEADS } from './sample-leads.js';

test('pipeline counts only open quotes, kept apart by currency', () => {
  const s = summarise(SAMPLE_LEADS);
  assert.deepEqual(s.pipeline, { EUR: 437 + 950, GBP: 3500 });
});

test('monthly recurring counts only active retainers', () => {
  const s = summarise(SAMPLE_LEADS);
  assert.deepEqual(s.monthlyRecurring, { EUR: 450 + 600, USD: 1200 });
});

test('win rate ignores leads that have not reached a decision', () => {
  // 4 won, 2 lost, the rest open or parked
  assert.equal(summarise(SAMPLE_LEADS).winRate, 67);
});

test('referrals lead the source chart and win every time in the sample', () => {
  assert.equal(bySource(SAMPLE_LEADS)[0].label, 'Referral');
  const referral = winRateBySource(SAMPLE_LEADS).find((r) => r.label === 'Referral');
  assert.equal(referral.rate, 100);
});

test('a source with leads but no wins shows a zero, not nothing', () => {
  const linkedIn = winRateBySource(SAMPLE_LEADS).find((r) => r.label === 'LinkedIn');
  assert.equal(linkedIn.rate, 0);
});
