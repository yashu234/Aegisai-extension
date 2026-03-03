chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "LOG_EVENT") {
    chrome.storage.local.get(["logs"], (result) => {
      const logs = result.logs || [];
      logs.push({
        time: new Date().toISOString(),
        event: message.message,
        url: sender.tab.url
      });

      chrome.storage.local.set({ logs: logs });
    });
  }
});