// api.js - everything that talks to the network lives here.

const API_URL = 'https://jsonplaceholder.typicode.com/users';
const TIMEOUT_MS = 8000;

// A Promise that rejects after `ms`. Raced against fetch so a slow
// server can't leave the user staring at "loading" forever.
function timeout(ms) {
  return new Promise((_, reject) => {
    setTimeout(() => reject(new Error('The server took too long to answer.')), ms);
  });
}

export async function fetchUsers() {
  const response = await Promise.race([fetch(API_URL), timeout(TIMEOUT_MS)]);

  // fetch() only rejects on network failure, not on 404/500 - check by hand.
  if (!response.ok) {
    throw new Error(`The server replied with status ${response.status}.`);
  }

  const data = await response.json();

  // The API returns lots of fields we don't need. Keep only what we show.
  return data.map((user) => ({
    id: user.id,
    name: user.name,
    email: user.email,
    phone: user.phone.split(' x')[0], // drop the "x56442" extension
    city: user.address.city,
  }));
}
