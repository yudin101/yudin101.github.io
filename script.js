const dot = document.querySelector(".dot");
const statusText = document.querySelector(".status-text");

// Get laptop's status
async function isLaptopUp() {
  try {
    const response = await fetch("https://local.yudin101.com.np", {
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    return response.ok;
  } catch {
    return false;
  }
}

// Set the dot color
function setDot(color) {
  dot.classList.remove("green-dot", "yellow-dot", "red-dot");
  dot.classList.add(`${color}-dot`);
}

// Show the status in the frontend
let checking = false;
async function updateStatus() {
  // If status is being currently checked, skip
  if (checking) return;
  checking = true;

  setDot("yellow");
  statusText.textContent = "Checking...";

  const laptopStatus = await isLaptopUp();

  setDot(laptopStatus ? "green" : "red");
  statusText.textContent = laptopStatus ? "Online" : "Offline";
  checking = false;
}

// Update status once at start then every 60 seconds
updateStatus();
setInterval(updateStatus, 60_000);

// Update status when user returns to webpage
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) updateStatus();
});
