// main.js - wires the API and the UI together.

import { fetchUsers } from './api.js';
import { els, showLoading, showError, renderUsers, clearList } from './ui.js';

let allUsers = [];

async function loadUsers() {
  showLoading(true);
  showError('');
  clearList();

  try {
    allUsers = await fetchUsers();
    applySearch();
  } catch (error) {
    allUsers = [];
    showError(error.message);
  } finally {
    // Runs on success AND failure, so the loading message never gets stuck.
    showLoading(false);
  }
}

function applySearch() {
  const query = els.search.value.trim();

  const matches = allUsers
    .filter((user) => user.name.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => a.name.localeCompare(b.name));

  renderUsers(matches, query, allUsers.length);
}

els.search.addEventListener('input', applySearch);
els.reload.addEventListener('click', loadUsers);
els.retry.addEventListener('click', loadUsers);

loadUsers();
