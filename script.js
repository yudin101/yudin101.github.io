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

// Show the status in the frontend
async function updateStatus() {
  // Reset
  dot.classList.add("yellow-dot");
  dot.classList.remove("green-dot", "red-dot");
  statusText.textContent = "Checking...";

  const laptopStatus = await isLaptopUp();

  statusText.textContent = laptopStatus ? "Online" : "Offline";
  dot.classList.remove("yellow-dot");
  dot.classList.add(laptopStatus ? "green-dot" : "red-dot");
}

// Update status once at start then every 60 seconds
updateStatus();
setInterval(updateStatus, 60_000);

// Update status when user returns to webpage
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) updateStatus();
});
