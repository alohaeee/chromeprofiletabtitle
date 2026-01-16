let profileName = '';
let originalTitle = document.title;

async function init() {
  const result = await chrome.storage.local.get(['profileName']);
  profileName = result.profileName || 'Profile';
  updateTitle();
  observeTitle();
}

function updateTitle() {
  originalTitle = document.title.replace(/\s*\[.*?\]$/, '');
  if (profileName && !document.title.endsWith(']')) {
    document.title = `${originalTitle} [${profileName}]`;
  }
}

function observeTitle() {
  const observer = new MutationObserver(() => {
    const currentTitle = document.title;
    if (!currentTitle.endsWith(']')) {
      originalTitle = currentTitle;
      updateTitle();
    }
  });

  const titleElement = document.querySelector('title');
  if (titleElement) {
    observer.observe(titleElement, { childList: true, characterData: true, subtree: true });
  }
  observer.observe(document.head, { childList: true, subtree: true });
}

init();

chrome.storage.onChanged.addListener((changes, namespace) => {
  if (namespace === 'local' && changes.profileName) {
    profileName = changes.profileName.newValue;
    updateTitle();
  }
});
