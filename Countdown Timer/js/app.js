const end_date = "19 July 2026 01:40:00 PM";
document.getElementById("end_date").innerText = end_date;
const inputs = document.querySelectorAll("input");
function clock() {
  const end = new Date(end_date);
  const curr = Date.now();
  const diff = (end - curr) / 1000;
  if (diff < 0) return;

  // convert into days;
  inputs[0].value = Math.floor(diff / 3600 / 24);
  inputs[1].value = Math.floor(diff / 3600) % 24;
  inputs[2].value = Math.floor(diff / 60) % 60;
  inputs[3].value = Math.floor(diff) % 60;
}
clock();
setInterval(() => {
  clock();
}, 1000);
