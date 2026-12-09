document.getElementById('year').textContent = new Date().getFullYear();
const url = new URL(location.href);
for (const key of ['layout', 'design', 'accent']) url.searchParams.delete(key);
history.replaceState(null, '', url);
