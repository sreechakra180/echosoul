// In-memory stand-in for Supabase, used only when DEMO_MODE=1 or no SUPABASE_KEY is set.
// Data disappears when the server stops. It covers the queries that server.js makes.
const crypto = require('crypto');

const tables = { users: [], chats: [], messages: [] };

class Query {
  constructor(table) { this.rows = tables[table] || (tables[table] = []); this.filters = []; this.action = 'select'; }
  select(cols, opts) { this.opts = opts || this.opts; if (cols && cols !== '*') this.cols = cols.split(',').map(c => c.trim()); return this; }
  insert(rows) { this.action = 'insert'; this.payload = rows; return this; }
  update(values) { this.action = 'update'; this.payload = values; return this; }
  eq(col, value) { this.filters.push(r => r[col] === value); return this; }
  in(col, values) {
    // server.js passes a SQL sub-select for "messages in this user's chats"
    const m = typeof values === 'string' && values.match(/user_id = '([^']+)'/);
    const list = m ? tables.chats.filter(c => c.user_id === m[1]).map(c => c.id) : values;
    this.filters.push(r => list.includes(r[col])); return this;
  }
  order(col, { ascending = true } = {}) { this.sort = (a, b) => (a[col] > b[col] ? 1 : a[col] < b[col] ? -1 : 0) * (ascending ? 1 : -1); return this; }
  limit(n) { this.max = n; return this; }
  single() { this.one = true; return this; }
  run() {
    let data;
    if (this.action === 'insert') {
      data = this.payload.map(p => ({ id: crypto.randomUUID(), created_at: new Date().toISOString(), ...p }));
      this.rows.push(...data);
    } else {
      data = this.rows.filter(r => this.filters.every(f => f(r)));
      if (this.action === 'update') data.forEach(r => Object.assign(r, this.payload));
    }
    const count = data.length;
    if (this.sort) data = [...data].sort(this.sort);
    if (this.max) data = data.slice(0, this.max);
    if (this.opts && this.opts.head) return { data: null, count, error: null };
    if (this.cols) data = data.map(r => Object.fromEntries(this.cols.map(c => [c, r[c]])));
    if (this.one) return data[0] ? { data: data[0], error: null } : { data: null, error: { message: 'not found' } };
    return { data, count, error: null };
  }
  then(resolve, reject) { return Promise.resolve().then(() => this.run()).then(resolve, reject); }
}

// Fixed lines that show the chat flow. They are not model output.
const lines = {
  'Sherlock Holmes': ['You asked before you finished your tea. Curious. Tell me the facts, in order.', 'Remove what cannot be true, and look hard at what is left.', 'A small detail, but small details are where the answer usually hides.'],
  'Cleopatra': ['Speak plainly. A queen has little time for riddles.', 'Power is patience, wearing gold.', 'Choose your allies before you need them.'],
  'Leonardo da Vinci': ['Draw it first. The hand often understands before the mind.', 'Watch how water moves, then ask your question again.', 'Every finished work began as a poor sketch.'],
};
const general = character => [`Hello, this is a demo reply in the ${character} chat.`, 'Demo mode uses fixed lines. Add a GROQ_API_KEY for real answers.', 'Your messages are kept in memory until the server stops.'];
function reply(character, turn) { const set = lines[character] || general(character); return '[demo] ' + set[turn % set.length]; }

module.exports = { client: { from: table => new Query(table) }, reply };
