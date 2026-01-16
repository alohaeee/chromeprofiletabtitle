const input = document.getElementById('profileName');
const saveBtn = document.getElementById('save');
const status = document.getElementById('status');

chrome.storage.local.get(['profileName'], (result) => {
    if (result.profileName) {
        input.value = result.profileName;
    }
});

async function save() {
    const name = input.value.trim();
    if (!name) {
        status.textContent = 'Enter profile name';
        return;
    }
    
    await chrome.storage.local.set({ profileName: name });
    status.textContent = '✓ Saved';
    
    const tabs = await chrome.tabs.query({});
    tabs.forEach(tab => {
        chrome.tabs.reload(tab.id).catch(() => {});
    });
    
    setTimeout(() => window.close(), 500);
}

saveBtn.addEventListener('click', save);
input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') save();
});
