const sidebar = "ytd-watch-flexy #secondary, ytd-watch-next-secondary-results-renderer";
const recommendationCard = "ytd-compact-video-renderer, yt-lockup-view-model, ytd-rich-item-renderer";
let toast;
let hideToast;

function notify(message) {
  if (!toast?.isConnected) {
    toast = document.createElement("div");
    toast.className = "middle-queue-toast";
    toast.setAttribute("role", "status");
    document.body.append(toast);
  }
  toast.textContent = message;
  clearTimeout(hideToast);
  hideToast = setTimeout(() => toast?.remove(), 2200);
}

window.addEventListener("auxclick", async (event) => {
  if (event.button !== 1 || event.shiftKey || event.ctrlKey ||
      event.altKey || event.metaKey || event.defaultPrevented ||
      location.pathname !== "/watch" || !(event.target instanceof Element)) return;

  const link = event.target.closest("a[href]");
  if (!link?.closest(sidebar)) return;

  const url = new URL(link.href, location.href);
  const id = url.searchParams.get("v");
  if (url.origin !== location.origin || url.pathname !== "/watch" ||
      !id || !/^[A-Za-z0-9_-]{11}$/.test(id)) return;

  event.preventDefault();
  event.stopImmediatePropagation();

  const card = link.closest(recommendationCard);
  const titleNode = card?.querySelector(
    "#video-title, .ytLockupMetadataViewModelTitle, .yt-lockup-metadata-view-model__title",
  );
  const title = titleNode?.textContent.trim() || link.getAttribute("title") ||
    link.getAttribute("aria-label") || link.textContent.trim();

  try {
    const result = await browser.runtime.sendMessage({ type: "save", id, title });
    notify(result === "duplicate" ? "Already in Middle Queue" : "Saved to Middle Queue");
  } catch {
    notify("Couldn’t save. Shift + middle-click to open.");
  }
}, { capture: true });
