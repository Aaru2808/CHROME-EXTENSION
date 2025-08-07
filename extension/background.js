
let activeTabId = null;
let startTime = null;
let activeDomain = null;

// Get domain from URL
function getDomain(url) {
  try {
    return new URL(url).hostname.replace('www.', '');
  } catch {
    return null;
  }
}

// Track and send time
function trackTime() {
  if (activeTabId && startTime && activeDomain) {
    const endTime = Date.now();
    const timeSpent = Math.floor((endTime - startTime) / 1000); // in seconds

    if (timeSpent > 0) {
      // Save locally for popup
      chrome.storage.local.get([activeDomain], (result) => {
        const previousTime = result[activeDomain] || 0;
        const updatedTime = previousTime + timeSpent;
        chrome.storage.local.set({ [activeDomain]: updatedTime });
      });

      // Send to backend
      fetch('http://localhost:5000/api/time', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ domain: activeDomain, timeSpent })
      })
        .then((res) => res.json())
        .then(() => {
          console.log(`⏱ Sent to backend: ${activeDomain} - ${timeSpent}s`);
        })
        .catch((err) => {
          console.error(' Failed to send to backend:', err);
        });
    }
  }

  // Reset
  startTime = null;
  activeDomain = null;
  activeTabId = null;
}

// When tab is activated (user switches tab)
chrome.tabs.onActivated.addListener(async (activeInfo) => {
  trackTime(); // Track time on old tab

  const tab = await chrome.tabs.get(activeInfo.tabId);
  activeTabId = activeInfo.tabId;
  activeDomain = getDomain(tab.url);
  startTime = Date.now();
});

// When tab is updated (e.g. navigation, reload)
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (tab.active && changeInfo.status === 'complete') {
    trackTime();

    activeTabId = tabId;
    activeDomain = getDomain(tab.url);
    startTime = Date.now();
  }
});

// When window focus changes
chrome.windows.onFocusChanged.addListener(async (windowId) => {
  trackTime();

  if (windowId !== chrome.windows.WINDOW_ID_NONE) {
    const [tab] = await chrome.tabs.query({ active: true, windowId });
    if (tab) {
      activeTabId = tab.id;
      activeDomain = getDomain(tab.url);
      startTime = Date.now();
    }
  }
});

// Track time when browser is closed/unloaded
chrome.runtime.onSuspend.addListener(() => {
  trackTime();
});
