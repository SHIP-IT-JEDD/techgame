'use strict';

function getConfig() {
  const cfg = window.AIRTABLE_CONFIG;
  if (!cfg) {
    throw new Error('Missing config — copy config.example.js to config.js and add your Airtable credentials.');
  }
  const { PAT, BASE_ID, TABLE } = cfg;
  if (!PAT || PAT.startsWith('patXXXX') || !BASE_ID || BASE_ID.startsWith('appXXXX')) {
    throw new Error('Airtable not configured yet. Edit config.js with your PAT and Base ID.');
  }
  return cfg;
}

function apiUrl(table, params) {
  const { BASE_ID } = getConfig();
  const base = `https://api.airtable.com/v0/${BASE_ID}/${encodeURIComponent(table)}`;
  if (!params) return base;
  const qs = new URLSearchParams(params).toString();
  return qs ? `${base}?${qs}` : base;
}

function headers() {
  return {
    Authorization: `Bearer ${getConfig().PAT}`,
    'Content-Type': 'application/json'
  };
}

async function submitAnswer(name, answer) {
  const { TABLE } = getConfig();
  const trimmed = answer.trim();
  if (!trimmed) throw new Error('Please write an answer before submitting.');

  const res = await fetch(apiUrl(TABLE), {
    method: 'POST',
    headers: headers(),
    body: JSON.stringify({
      records: [{
        fields: {
          Name: name.trim() || 'Anonymous',
          Answer: trimmed,
          'Submitted At': new Date().toISOString()
        }
      }]
    })
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error?.message || `Submission failed (${res.status})`);
  }
}

async function fetchAllSubmissions() {
  const { TABLE } = getConfig();
  const records = [];
  let offset = null;

  do {
    const params = { 'sort[0][field]': 'Submitted At', 'sort[0][direction]': 'desc' };
    if (offset) params.offset = offset;

    const res = await fetch(apiUrl(TABLE, params), { headers: headers() });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error?.message || `Failed to load submissions (${res.status})`);
    }

    const data = await res.json();
    records.push(...data.records);
    offset = data.offset || null;
  } while (offset);

  return records.map(r => ({
    id: r.id,
    name: r.fields.Name || 'Anonymous',
    answer: r.fields.Answer || '',
    submittedAt: r.fields['Submitted At'] || ''
  }));
}

window.AirtableClient = { submitAnswer, fetchAllSubmissions };
