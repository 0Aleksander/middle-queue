const store = browser.storage.local;
const list = document.querySelector("#queue");
const vault = document.querySelector("#vault");
const obsidian = document.querySelector("#obsidian");
const status = document.querySelector("#status");
let queue = [];

function watchUrl(id) {
  return `https://www.youtube.com/watch?v=${id}`;
}

function videoTitle(video) {
  return video.title || `YouTube video ${video.id}`;
}

function markdown() {
  const date = new Date().toISOString().slice(0, 10);
  const items = queue.map((video) => {
    const title = videoTitle(video).replace(/\s+/g, " ").replace(/[\\[`\]*_<>~&]/g, "\\$&");
    return `- [ ] [${title}](${watchUrl(video.id)})`;
  });
  return `## Saved videos · ${date}\n\n${items.join("\n")}\n`;
}

function updateExport() {
  const params = new URLSearchParams({ file: "Middle Queue", append: "true", content: markdown() });
  if (vault.value.trim()) params.set("vault", vault.value.trim());

  const uri = `obsidian://new?${params}`;
  // Pass spaces as percent escapes for the external protocol handler.
  const href = uri.replaceAll("+", "%20");
  const tooLong = href.length > 8000;
  if (tooLong) {
    obsidian.removeAttribute("href");
    obsidian.setAttribute("aria-disabled", "true");
  } else {
    obsidian.href = href;
    obsidian.removeAttribute("aria-disabled");
  }
  document.querySelector("#export-hint").textContent = tooLong
    ? "This queue is too large for a single Obsidian link. Copy Markdown and paste it into your note."
    : "Adds a snapshot to the Middle Queue note.";
}

function render(videos) {
  queue = videos;
  const focusedId = document.activeElement?.dataset.removeId;
  const previousIndex = Array.from(list.children).findIndex((item) => item.dataset.id === focusedId);

  list.replaceChildren(...queue.map((video) => {
    const item = document.createElement("li");
    item.dataset.id = video.id;

    const link = document.createElement("a");
    link.href = watchUrl(video.id);
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = videoTitle(video);

    const remove = document.createElement("button");
    remove.type = "button";
    remove.textContent = "Remove";
    remove.dataset.removeId = video.id;
    remove.setAttribute("aria-label", `Remove ${videoTitle(video)}`);
    remove.addEventListener("click", async () => {
      status.textContent = "";
      try {
        await browser.runtime.sendMessage({ type: "remove", id: video.id });
      } catch {
        status.textContent = "Couldn’t remove the video. Try again.";
      }
    });
    item.append(link, remove);
    return item;
  }));

  document.querySelector("#count").textContent = `${queue.length} saved`;
  document.querySelector("#empty").hidden = queue.length > 0;
  document.querySelector("#export").hidden = queue.length === 0;
  updateExport();

  if (previousIndex >= 0) {
    const next = list.children[Math.min(previousIndex, queue.length - 1)];
    next?.querySelector("button").focus();
  }
}

vault.addEventListener("input", updateExport);
vault.addEventListener("change", async () => {
  try {
    await store.set({ vault: vault.value.trim() });
  } catch {
    status.textContent = "Couldn’t remember your vault name.";
  }
});

document.querySelector("#copy").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(markdown());
    status.textContent = "Markdown copied.";
  } catch {
    status.textContent = "Couldn’t copy Markdown. Try again.";
  }
});

browser.storage.onChanged.addListener((changes, area) => {
  if (area === "local" && changes.queue) render(changes.queue.newValue ?? []);
});

store.get(["queue", "vault"]).then((saved) => {
  vault.value = saved.vault ?? "";
  render(saved.queue ?? []);
}).catch(() => {
  status.textContent = "Couldn’t load your queue. Reopen Middle Queue to retry.";
});
