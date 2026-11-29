const countdown = document.querySelector('[data-countdown]');
const target = Date.parse('2027-01-23T00:00:00+08:00');
function updateCountdown() {
  const remaining = Math.max(0, Math.floor((target - Date.now()) / 1000));
  const values = [Math.floor(remaining / 86400), Math.floor(remaining / 3600) % 24, Math.floor(remaining / 60) % 60, remaining % 60];
  countdown.querySelectorAll('strong').forEach((node, index) => { node.textContent = String(values[index]).padStart(2, '0'); });
}
updateCountdown();
setInterval(updateCountdown, 1000);
