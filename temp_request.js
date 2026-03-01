import fetch from 'node-fetch';
(async () => {
  try {
    const res = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'adir@gmail.com', password: 'test' }),
    });
    const text = await res.text();
    console.log('status', res.status, 'body', text);
  } catch (e) {
    console.error('err', e);
  }
})();
