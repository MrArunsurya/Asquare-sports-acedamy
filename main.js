const updates = [
  "🏏 New cricket coaching batch starts Monday",
  "🏋️ Gym morning slots available",
  "🏸 Badminton court maintenance on Sunday"
];

const list = document.getElementById("updatesList");

updates.forEach(update => {
  const item = document.createElement("div");
  item.className = "list-group-item";
  item.textContent = update;
  list.appendChild(item);
});
document.getElementById("enquiryForm").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Thank you! We will contact you soon.");
  this.reset();
});
