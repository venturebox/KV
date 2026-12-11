import { mountHome } from "/kv/home.js";

const timeEl = document.getElementById("ios-time");

function updateStatusTime() {
  if (!timeEl) return;
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  timeEl.textContent = `${hours}:${minutes}`;
}

updateStatusTime();
setInterval(updateStatusTime, 15_000);

const app = document.getElementById("kv-app");
if (app) mountHome(app);
