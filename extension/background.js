const store = browser.storage.local;
const videoIdPattern = /^[A-Za-z0-9_-]{11}$/;
let pendingWrite = Promise.resolve();

async function updateQueue(message) {
  const { queue = [] } = await store.get("queue");
  if (message.type === "remove") {
    await store.set({ queue: queue.filter((video) => video.id !== message.id) });
    return;
  }

  if (queue.some((video) => video.id === message.id)) return "duplicate";

  await store.set({
    queue: [{
      id: message.id,
      title: typeof message.title === "string" ? message.title.trim().slice(0, 300) : "",
      savedAt: new Date().toISOString(),
    }, ...queue],
  });
  return "saved";
}

browser.runtime.onMessage.addListener((message) => {
  if (!["save", "remove"].includes(message?.type) ||
      typeof message.id !== "string" ||
      !videoIdPattern.test(message.id)) return;

  // Serialize changes from the popup and every open YouTube tab.
  const result = pendingWrite.then(() => updateQueue(message));
  pendingWrite = result.catch(() => {});
  return result;
});
