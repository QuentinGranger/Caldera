import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import test from 'node:test';

const { buildCeoBrief } = createRequire(import.meta.url)(
  '../scripts/make/ceo-brief.cjs',
);
const now = new Date('2026-11-29T08:00:00Z');
const finance = {
  sales_source_connected: true,
  date: '2026-11-28',
  paid_orders: 0,
};
const orders = {
  schema: 1,
  asOf: now.toISOString(),
  toPrepare: 0,
  preparing: 0,
  readyToShip: 0,
  waitingPreorder: 0,
  awaitingShipment48h: 0,
  paymentReview: 0,
  paymentProcessing1h: 0,
  inconsistentPaidOrders: 0,
  refundActionRequired: 0,
  refundPending24h: 0,
};

test('un jour sans ventes reste publiable lorsque les deux sources sont valides', () => {
  const result = buildCeoBrief({ finance, orders }, now);
  assert.equal(result.publication, 'autorisée');
  assert.ok(result.content);
  assert.ok(result.archiveKey);
});

test('une source manquante, périmée ou incorrecte suspend aussi l’archivage', () => {
  for (const input of [
    { finance: 'Payment Required', orders: 'Payment Required' },
    { finance: null, orders },
    { finance, orders: null },
    { finance: { ...finance, paid_orders: -1 }, orders },
    { finance: { ...finance, paid_orders: undefined }, orders },
    { finance: { ...finance, date: '2026-11-27' }, orders },
    { finance, orders: { ...orders, asOf: '2026-11-28T08:00:00Z' } },
    { finance, orders: { ...orders, toPrepare: -1 } },
  ]) {
    const result = buildCeoBrief(input, now);
    assert.equal(result.publication, 'suspendue');
    assert.equal(result.content, undefined);
    assert.equal(result.archiveKey, undefined);
  }
});
