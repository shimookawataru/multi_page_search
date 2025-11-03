chrome.runtime.onInstalled.addListener(() => {
    console.log('Background script is running');
});

chrome.commands.onCommand.addListener((command) => {
    if (command === "open-custom-search") {
        createSearchUI();
        console.log('Command received:', command); // デバッグ用ログ
        chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
            if (tabs[0]?.id && tabs[0].url && !tabs[0].url.startsWith('chrome://') && !tabs[0].url.startsWith('about:')) {
                console.log('Injecting content.js into tab:', tabs[0].id); // デバッグ用ログ
                chrome.scripting.executeScript({
                    target: { tabId: tabs[0].id },
                    files: ["content.js"]
                });
            } else {
                console.warn('Cannot execute script on this page:', tabs[0]?.url);
            }
        });
    }
});