// Background script for context menu

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "clean-text",
    title: "Clean Text with SmartText AI",
    contexts: ["selection"]
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "clean-text") {
    chrome.tabs.sendMessage(tab.id, {
      action: "clean_and_copy",
      text: info.selectionText
    });
  }
});
