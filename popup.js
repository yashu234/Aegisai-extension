document.getElementById("viewLogs").addEventListener("click", () => {
  chrome.storage.local.get(["logs"], (result) => {
    const logs = result.logs || [];
    const logContainer = document.getElementById("logs");
    logContainer.innerHTML = "";

    logs.forEach(log => {
      const div = document.createElement("div");
      div.textContent = `${log.time} - ${log.event}`;
      logContainer.appendChild(div);
    });
  });
});