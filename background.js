chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "checkWithVeda",
    title: "Check with VEDA",
    contexts: ["selection"]
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "checkWithVeda") {
    const selectedText = encodeURIComponent(info.selectionText);
    const vedaDashboardURL = `https://your-veda-dashboard.com?text=${selectedText}`;
    chrome.tabs.create({ url: vedaDashboardURL });
  }
});
