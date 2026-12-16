const navigation = document.querySelector("#navigation");
const menu = document.querySelector(".menu-toggle");

function setMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  navigation.classList.toggle("open", open);
  if (open) navigation.querySelector("a").focus({ preventScroll: true });
}

menu.hidden = false;
menu.addEventListener("click", () => setMenu(!navigation.classList.contains("open")));
document.addEventListener("click", (event) => {
  if (navigation.classList.contains("open") && !menu.contains(event.target)) setMenu(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navigation.classList.contains("open")) {
    setMenu(false);
    menu.focus();
  }

  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (event.target.matches("input, textarea, select, [contenteditable]")) return;

  if (/^[1-4]$/.test(event.key)) {
    navigation.querySelectorAll("a")[Number(event.key) - 1].click();
  }
});

// Keep old poster bookmarks working alongside the new section links.
function redirectBookmark() {
  const aliases = { "#proof": "#projects", "#practice": "#about", "#content-stage": "#work" };
  const destination = aliases[location.hash.toLowerCase()];
  if (destination) location.replace(destination);
}

redirectBookmark();
window.addEventListener("hashchange", redirectBookmark);

const clock = document.querySelector("#denver-time");
const denverTime = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Denver",
  hour: "numeric",
  minute: "2-digit",
  timeZoneName: "short",
});

function updateClock() {
  const now = new Date();
  clock.dateTime = now.toISOString();
  clock.textContent = denverTime.format(now);
}

updateClock();
clock.hidden = false;
setTimeout(() => {
  updateClock();
  setInterval(updateClock, 60000);
}, 60000 - Date.now() % 60000);

const copyButton = document.querySelector(".copy");
const statusText = document.querySelector(".copy-status");
if (navigator.clipboard?.writeText) {
  let resetStatus;
  copyButton.hidden = false;
  copyButton.addEventListener("click", async () => {
    const email = document.querySelector('a[href^="mailto:"]').textContent;
    try {
      await navigator.clipboard.writeText(email);
      statusText.textContent = "Copied!";
    } catch {
      statusText.textContent = "Select the email address to copy it.";
    }
    clearTimeout(resetStatus);
    resetStatus = setTimeout(() => { statusText.textContent = ""; }, 3000);
  });
}
