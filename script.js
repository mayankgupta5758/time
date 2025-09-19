function updateTimeAndDate() {
  // Force IST timezone
  const now = new Date(
    new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" })
  );

  let hours = now.getHours();
  const minutes = now.getMinutes().toString().padStart(2, "0");
  const seconds = now.getSeconds().toString().padStart(2, "0");
  let amPm = hours >= 12 ? "PM" : "AM";

  if (hours > 12) {
    hours -= 12;
  } else if (hours === 0) {
    hours = 12;
  }

  // HHMM + AM/PM → 6 chars
  let timeStr = hours.toString().padStart(2, "0") + minutes + amPm;

  // Fill main time (6 chars)
  for (let i = 0; i < timeStr.length; i++) {
    document.getElementById("char" + i + "1").textContent = timeStr[i];
    document.getElementById("char" + i + "2").textContent = timeStr[i];
  }

  // Fill seconds row
  document.getElementById("char61").textContent = seconds[0];
  document.getElementById("char62").textContent = seconds[0];
  document.getElementById("char71").textContent = seconds[1];
  document.getElementById("char72").textContent = seconds[1];
}

updateTimeAndDate();
setInterval(updateTimeAndDate, 1000); // update every second
