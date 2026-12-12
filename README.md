![Middle Queue. Save the video. Skip the tab. A thick marker arrow cuts across a packed collage of Japanese woodblock prints, European paintings, and Egyptian artifacts.](docs/hero.jpg)

# Middle Queue

**Middle-click a YouTube recommendation to save it without opening a new tab.** A small browser extension for Zen and Firefox.

[Install](#install-in-zen-or-firefox) · [Use the queue](#use-the-queue) · [Export to Obsidian](#export-to-obsidian)

I’d open a recommendation in the background, then another, then another. By the time I sat down to do schoolwork, I had fifty YouTube tabs in Zen. I wanted to keep the middle-click habit and choose what to watch later.

## Use the queue

1. **Save.** Middle-click a video recommendation in the sidebar while watching YouTube. A small message confirms the save.
2. **Watch.** Open Middle Queue from the toolbar or the Extensions menu. Click a title to open it.
3. **Clear a spot.** Click **Remove** to take a video out of the queue. Saving the same video twice keeps one entry.

Hold **Shift** while middle-clicking to let the browser open the recommendation as usual.

<img src="docs/queue.png" width="390" alt="The actual Middle Queue popup with three saved videos, a Remove button beside each one, and controls to append to Obsidian or copy Markdown.">

## Install in Zen or Firefox

Use Zen or Firefox 142 or newer. This is a temporary installation for trying the extension from source.

1. Choose **Code → Download ZIP** and extract it, or run `git clone https://github.com/0Aleksander/middle-queue.git`.
2. Paste `about:debugging#/runtime/this-firefox` into the browser address bar.
3. Choose **Load Temporary Add-on**, then select `extension/manifest.json`.
4. Reload any YouTube pages you already had open.

The browser unloads the temporary add-on when you restart. Export the queue before removing the extension if you want to keep a copy. [Mozilla’s temporary installation guide](https://extensionworkshop.com/documentation/develop/temporary-installation-in-firefox/)

## Export to Obsidian

Open **Export queue** in the popup. Choose **Append to Obsidian** to add a Markdown checklist to a note named **Middle Queue**. Enter a vault name if you want to target a specific vault. The browser may ask permission to open Obsidian.

Each append adds a snapshot of the current list. Use **Copy Markdown** to put the checklist in a different note or to export a list that’s too large for the Obsidian link. Exporting leaves your saved videos in the browser queue. [Obsidian URI documentation](https://obsidian.md/help/uri)

## How it works

The content script recognizes standard video links in the desktop YouTube watch sidebar. It hands the title and video ID to the background script, which serializes updates and deduplicates entries. The popup reads the queue from local browser storage.

Middle Queue uses YouTube access to capture the recommendation, local storage for the queue and vault preference, and clipboard access for **Copy Markdown**. It has no account, analytics, or server. It passes a snapshot to Obsidian when you choose **Append to Obsidian**.

## Development

The extension uses plain HTML, CSS, and JavaScript. After changing a content script, reload both the add-on in the browser debugger and the YouTube page.

Run Mozilla’s linter from the repo root.

```sh
npx --yes web-ext lint --source-dir extension
```

## Cover artwork

The collage pulls from my Japan, Myth, and Egypt lock-in edits.

- **Japan** · Hokusai’s [*The Great Wave*](https://www.metmuseum.org/art/collection/search/45434) and [*Red Fuji*](https://www.metmuseum.org/art/collection/search/36490), and Hiroshige’s [*Night Rain at Karasaki*](https://www.metmuseum.org/art/collection/search/36531) and [*Moonlit Night at Miyanokoshi*](https://www.metmuseum.org/art/collection/search/56677).
- **Myth** · Michelangelo’s [*The Creation of Adam*](https://commons.wikimedia.org/wiki/File:Creaci%C3%B3n_de_Ad%C3%A1n.jpg), Rembrandt’s [*Portrait of Marten Soolmans*](https://www.rijksmuseum.nl/en/collection/object/Portrait-of-Marten-Soolmans--8e1e37eae253bf0f528928483b8ca933), and Vermeer’s [*Girl with a Pearl Earring*](https://www.mauritshuis.nl/en/our-collection/artworks/670-girl-with-a-pearl-earring/).
- **Egypt** · The Met’s [*Papyrus of Amenhotep*](https://www.metmuseum.org/art/collection/search/554676), [*Inner Coffin of Nephthys*](https://www.metmuseum.org/art/collection/search/558155), [*Wedjat Eye Amulet*](https://www.metmuseum.org/art/collection/search/547767), and [*Winged Scarab*](https://www.metmuseum.org/art/collection/search/551777).
