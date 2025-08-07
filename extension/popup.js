function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
}

chrome.storage.local.get(null, (data) => {
    const siteList = document.getElementById('site-list');
    siteList.innerHTML = ''; // clear "Loading..."

    const sorted = Object.entries(data).sort((a, b) => b[1] - a[1]);

    if (sorted.length === 0) {
        siteList.innerHTML = '<li>No data yet</li>';
        return;
    }

    for (const [site, time] of sorted) {
        const li = document.createElement('li');
        li.textContent = `${site}: ${formatTime(time)}`;
        siteList.appendChild(li);
    }
});

document.getElementById('open-report').addEventListener('click', () => {
  window.open('dashboard.html');
});
