![Middle Queue. Save the video. Skip the tab. A diagram shows a middle mouse click adding a video to the queue.](docs/hero.png)

# Middle Queue

Middle-click a recommendation in the YouTube watch sidebar to save it without opening a new tab. Pick a video from your queue when you actually want to watch it.

## Why it exists

I kept middle-clicking YouTube recommendations while watching another video. It was easier than going through the Watch Later menu, and suddenly I had fifty tabs sitting in Zen. Middle Queue keeps that same gesture and stores the link locally. The video loads when you choose to open it.

## Try it in Zen or Firefox

1. Download this repository via **Code → Download ZIP** and extract it, or clone it with `git clone https://github.com/0Aleksander/middle-queue.git`.
2. Open `about:debugging#/runtime/this-firefox` in Zen or Firefox (Firefox 142 or newer).
3. Click **Load Temporary Add-on**, then select `extension/manifest.json`.
4. Reload any open YouTube pages. On a video watch page, middle-click a recommendation in the sidebar. A small message confirms the save.
5. Open **Middle Queue** from the toolbar or the Extensions menu. Click a title to watch it or **Remove** to take it out of the queue.

Hold **Shift** while middle-clicking to let the browser handle the click as usual. The temporary install ends when the browser restarts. Export anything you want to keep before removing the extension.

<img src="docs/queue.png" width="390" alt="Middle Queue popup with three saved videos and Obsidian export controls.">

## Take your queue to Obsidian

Open **Export queue** in the popup. Enter a vault name if you want to target a specific vault, then pick **Append to Obsidian**. Obsidian creates or appends to a note named **Middle Queue**, with the videos as a Markdown checklist. Your browser may ask permission to open Obsidian.

Each export adds a snapshot of the current queue. Saved videos stay in the browser queue until you remove them. Use **Copy Markdown** to paste the same checklist into a note of your choice. Copy also works when the queue is too large for a single Obsidian link.

## How it works

The content script handles unmodified middle-clicks on standard video links in the YouTube watch sidebar. The background script serializes saves and removals, and deduplicates by video ID. The popup reads the queue from local browser storage.

Middle Queue requests access to desktop YouTube pages to recognize the sidebar and read recommendation titles. It uses local storage for the queue and vault preference, and clipboard access for **Copy Markdown**. It has no account, server, analytics, or API key. It sends a queue snapshot to Obsidian only when you choose **Append to Obsidian**.

## Development

The extension uses plain HTML, CSS, and JavaScript. Load `extension/manifest.json` through the browser debugger. After editing a content script, reload both the add-on and the YouTube page.

Run Mozilla's extension linter from the repo root.

```sh
npx --yes web-ext lint --source-dir extension
```

See [Mozilla’s temporary installation guide](https://extensionworkshop.com/documentation/develop/temporary-installation-in-firefox/) and [Obsidian’s URI documentation](https://obsidian.md/help/uri).
