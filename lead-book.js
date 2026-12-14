// The sums behind the Lead Book tiles and charts.
// Kept apart from the page so they can be tested.

const isWon = (lead) => lead.status.startsWith('Won');
const isDecided = (lead) => isWon(lead) || lead.status === 'Lost';
const isOpen = (lead) => lead.status === 'Open' || lead.status === 'Proposal sent';

function addTo(totals, currency, amount) {
  totals[currency] = (totals[currency] || 0) + amount;
}

export function summarise(leads) {
  const pipeline = {};
  const monthlyRecurring = {};

  for (const lead of leads) {
    if (isOpen(lead) && lead.amount) addTo(pipeline, lead.currency, lead.amount);
    if (lead.status === 'Won (active)' && lead.per === 'monthly' && lead.amount) {
      addTo(monthlyRecurring, lead.currency, lead.amount);
    }
  }

  const decided = leads.filter(isDecided);
  const winRate = decided.length ? Math.round((decided.filter(isWon).length / decided.length) * 100) : 0;

  return {
    total: leads.length,
    open: leads.filter(isOpen).length,
    pipeline,
    monthlyRecurring,
    winRate,
  };
}

export function bySource(leads) {
  const counts = {};
  for (const lead of leads) counts[lead.source || 'Unknown'] = (counts[lead.source || 'Unknown'] || 0) + 1;
  return Object.entries(counts)
    .map(([label, value]) => ({ label, value }))
    .sort((a, b) => b.value - a.value);
}

// Win rate per source, counting only leads that reached a decision.
// A source with lots of leads and no wins shows up here, where a plain count would hide it.
export function winRateBySource(leads) {
  const groups = {};
  for (const lead of leads.filter(isDecided)) {
    const source = lead.source || 'Unknown';
    groups[source] ??= { won: 0, decided: 0 };
    groups[source].decided += 1;
    if (isWon(lead)) groups[source].won += 1;
  }
  return Object.entries(groups)
    .map(([label, g]) => ({ label, rate: Math.round((g.won / g.decided) * 100), decided: g.decided }))
    .sort((a, b) => b.rate - a.rate);
}

export function formatMoney(amount, currency) {
  return new Intl.NumberFormat('en-IE', { style: 'currency', currency, maximumFractionDigits: 0 }).format(amount);
}
