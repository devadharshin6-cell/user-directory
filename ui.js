// ui.js - all the DOM work. No fetching, no app state in here.

const $ = (id) => document.getElementById(id);

export const els = {
  list: $('list'),
  loading: $('loading'),
  error: $('error'),
  errorText: $('error-text'),
  empty: $('empty'),
  count: $('count'),
  reload: $('reload'),
  search: $('search'),
  retry: $('retry'),
};

export function showLoading(isLoading) {
  els.loading.hidden = !isLoading;
  els.reload.disabled = isLoading;
  els.reload.textContent = isLoading ? 'Loading…' : 'Reload list';
}

export function showError(message) {
  els.errorText.textContent = message
    ? `Couldn't load the directory. ${message}`
    : '';
  els.error.hidden = !message;
}

function initials(name) {
  return name
    .replace(/^(Mr|Mrs|Ms|Dr)\.?\s+/i, '')
    .split(' ')
    .slice(0, 2)
    .map((part) => part[0])
    .join('');
}

// Wrap the matching part of a name in <mark> without using innerHTML.
function highlight(text, query) {
  const frag = document.createDocumentFragment();
  const start = query ? text.toLowerCase().indexOf(query.toLowerCase()) : -1;

  if (start === -1) {
    frag.append(text);
    return frag;
  }

  const mark = document.createElement('mark');
  mark.textContent = text.slice(start, start + query.length);
  frag.append(text.slice(0, start), mark, text.slice(start + query.length));
  return frag;
}

function createRow(user, query) {
  const li = document.createElement('li');
  li.className = 'person';

  const avatar = document.createElement('span');
  avatar.className = 'avatar';
  avatar.style.setProperty('--hue', (user.id * 47) % 360);
  avatar.textContent = initials(user.name);
  avatar.setAttribute('aria-hidden', 'true');

  const who = document.createElement('div');
  who.className = 'who';
  const name = document.createElement('strong');
  name.append(highlight(user.name, query));
  const email = document.createElement('a');
  email.href = `mailto:${user.email}`;
  email.textContent = user.email;
  who.append(name, email);

  const phone = document.createElement('span');
  phone.className = 'phone';
  phone.textContent = user.phone;

  const city = document.createElement('span');
  city.className = 'city';
  city.textContent = user.city;

  li.append(avatar, who, phone, city);
  return li;
}

export function renderUsers(users, query = '', total = users.length) {
  els.list.replaceChildren(...users.map((user) => createRow(user, query)));

  els.count.textContent = query
    ? `${users.length} of ${total} people`
    : total ? `${total} people` : '';

  els.empty.hidden = users.length > 0 || total === 0;
  if (!els.empty.hidden) {
    els.empty.textContent = `Nobody called "${query}". Check the spelling or clear the search.`;
  }
}

export function clearList() {
  els.list.replaceChildren();
  els.count.textContent = '';
  els.empty.hidden = true;
}
