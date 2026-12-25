const form = document.querySelector('form');
const search = document.querySelector('#search');
const results = document.querySelector('#results');
const statusLine = document.querySelector('#status');
const key = 'devconnect.contacts.v1';
let contacts = [];
try {
  const saved = JSON.parse(localStorage.getItem(key) || '[]');
  if (Array.isArray(saved)) contacts = saved;
} catch { statusLine.textContent = 'Browser storage is unavailable.'; }

function save() {
  try {
    localStorage.setItem(key,JSON.stringify(contacts));
    statusLine.textContent = 'Saved in this browser.';
  } catch { statusLine.textContent = 'Changes are in memory only.'; }
  render();
}

function render() {
  const term = search.value.toLowerCase().trim();
  results.replaceChildren();
  for (const {login,skills} of contacts) {
    if (!(login + ' ' + skills).toLowerCase().includes(term)) continue;
    const card = document.createElement('article');
    const link = document.createElement('a');
    link.href = 'https://github.com/' + encodeURIComponent(login);
    link.textContent = '@' + login;
    const tags = document.createElement('p');
    tags.textContent = skills;
    const button = document.createElement('button');
    button.className = 'secondary';
    button.textContent = 'Remove';
    button.onclick = () => { contacts = contacts.filter(c => c.login !== login); save(); };
    card.append(link,tags,button);
    results.append(card);
  }
  if (!results.children.length) results.textContent = contacts.length ? 'No matching profiles.' : 'Add your first profile above.';
}
form.onsubmit = event => {
  event.preventDefault();
  const {login,skills} = Object.fromEntries(new FormData(form));
  if (!skills.trim()) { statusLine.textContent = 'Add at least one skill.'; return; }
  contacts = contacts.filter(c => c.login.toLowerCase() !== login.toLowerCase());
  contacts.unshift({login,skills:skills.trim()});
  form.reset();
  search.value = '';
  save();
};
search.oninput = render;
render();
