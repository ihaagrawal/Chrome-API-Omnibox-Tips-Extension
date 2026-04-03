# 🚀 Chrome API Omnibox + Tips Extension

A powerful Chrome Extension that enhances developer productivity by:

* 🔍 Searching Chrome Extension APIs directly from the address bar
* 📚 Opening official documentation instantly
* 💡 Displaying useful Chrome extension tips inside documentation pages

---

## ✨ Features

### 🔎 Omnibox API Search

* Type `api` in the Chrome address bar and press **TAB**
* Start typing any Chrome API (e.g., `tabs`, `storage`)
* Get instant suggestions
* Press **Enter** to open official docs

---

### 🧠 Smart Search History

* Stores your recent searches
* Shows most recent APIs first
* Avoids duplicates
* Keeps only the last 4 searches

---

### 💡 Developer Tips Widget

* Displays a **“Tip” button** on Chrome Extension documentation pages
* Fetches tips from a remote API
* Shows a random tip in a popover
* Updates automatically every 24 hours

---

## 🛠️ Tech Stack

* JavaScript (ES6+)
* Chrome Extensions API (Manifest V3)
* Service Workers
* Chrome Storage API
* Chrome Omnibox API
* Chrome Alarms API

---

## 📂 Project Structure

```
.
├── manifest.json
├── service-worker.js
├── sw-omnibox.js
├── sw-tips.js
├── content.js
├── images/
```

---

## ⚙️ Installation

1. Clone or download this repository

2. Open Chrome and go to:

   ```
   chrome://extensions/
   ```

3. Enable **Developer Mode** (top right)

4. Click **Load unpacked**

5. Select the project folder

---

## 🧪 How to Use

### 🔍 Omnibox Search

1. Click on the address bar
2. Type:

   ```
   api
   ```
3. Press **TAB**
4. Type an API name (e.g., `tabs`)
5. Press **Enter**

👉 Opens:

```
https://developer.chrome.com/docs/extensions/reference/tabs
```

---

### 💡 View Tips

* Visit any Chrome Extension API documentation page
  Example:

  ```
  https://developer.chrome.com/docs/extensions/reference/tabs
  ```
* You’ll see a **“Tip” button**
* Click it to view a developer tip

---

## 🐞 Debugging

### Check stored data:

```js
chrome.storage.local.get("apiSuggestions").then(console.log);
chrome.storage.local.get("tip").then(console.log);
```

### Reload extension:

* Go to `chrome://extensions/`
* Click **Reload**

---

## ⚠️ Permissions Used

* `storage` → Save search history and tips
* `alarms` → Refresh tips daily

---

## 🚀 Future Improvements

* ⭐ Fuzzy search (handle typos)
* 📊 Rank APIs by frequency
* ⚡ Instant preview of API docs
* 🎨 Better UI/UX for tips popover
* 🔥 Dark mode support

---

## 📌 Summary

This extension turns the Chrome address bar into a **developer search tool** while enhancing documentation with **contextual tips**, improving both speed and learning.

---

## 👩‍💻 Author

**Iha Agrawal**

---

## 📝 License

This project is open-source and free to use.
