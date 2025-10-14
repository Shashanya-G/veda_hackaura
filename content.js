// content.js
// This script runs in the context of every webpage

console.log("VEDA content script loaded");

// Example: Listen for messages from the extension
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "checkText") {
    let selectedText = window.getSelection().toString();
    console.log("User selected text:", selectedText);

    sendResponse({ text: selectedText || "No text selected" });
  }
});
