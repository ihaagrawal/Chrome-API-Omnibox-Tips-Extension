console.log("sw-tips.js");

const updateTip = async () => {
  const response = await fetch('https://chrome.dev/f/extension_tips/');
  const tips = await response.json();

  const randomIndex = Math.floor(Math.random() * tips.length);
  const tip = tips[randomIndex];

  await chrome.storage.local.set({ tip });
};

const ALARM_NAME = 'tip';

async function createAlarm() {
  const alarm = await chrome.alarms.get(ALARM_NAME);

  if (typeof alarm === 'undefined') {
    chrome.alarms.create(ALARM_NAME, {
      delayInMinutes: 1,
      periodInMinutes: 1440
    });

    await updateTip();
  }
}

createAlarm();

chrome.alarms.onAlarm.addListener(updateTip);

// messaging
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.greeting === 'tip') {
    chrome.storage.local.get('tip').then(sendResponse);
    return true;
  }
});