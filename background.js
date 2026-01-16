chrome.runtime.onInstalled.addListener(async () => {
  const result = await chrome.storage.local.get(['profileName']);
  if (!result.profileName) {
    console.log('Profile name not set. Click extension icon to set it.');
  }
});
