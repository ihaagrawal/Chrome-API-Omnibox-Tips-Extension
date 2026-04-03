console.log("sw-omnibox.js");

const URL_CHROME_EXTENSIONS_DOC = "https://developer.chrome.com/docs/extensions/reference/";
const NUMBER_OF_PREVIOUS_SEARCHES = 4;

chrome.omnibox.onInputChanged.addListener(async (input, suggest) => {
  await chrome.omnibox.setDefaultSuggestion({
    description: "Enter a Chrome API or choose from past searches",
  });

  const { apiSuggestions = ["tabs", "storage", "scripting"] } =
    await chrome.storage.local.get("apiSuggestions");

  const filtered = apiSuggestions.filter((api) =>
    api.toLowerCase().includes(input.toLowerCase())
  );

  const suggestions = filtered.map((api) => ({
    content: api,
    description: `Open chrome.${api} API`,
  }));

  suggest(suggestions);
});

async function updateHistory(input) {
  const { apiSuggestions = [] } = await chrome.storage.local.get("apiSuggestions");

  const filtered = apiSuggestions.filter((item) => item !== input);

  filtered.unshift(input);

  const trimmed = filtered.slice(0, NUMBER_OF_PREVIOUS_SEARCHES);

  return chrome.storage.local.set({ apiSuggestions: trimmed });
}

chrome.omnibox.onInputEntered.addListener(async (input) => {
  chrome.tabs.create({
    url: URL_CHROME_EXTENSIONS_DOC + input,
  });

  await updateHistory(input);
});

chrome.runtime.onInstalled.addListener(async ({ reason }) => {
  if (reason === "install") {
    await chrome.storage.local.set({
      apiSuggestions: ["tabs", "storage", "scripting"],
    });
  }
});