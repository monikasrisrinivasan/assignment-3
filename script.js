const services = [
  {
    name: "Employee Portal",
    status: "Operational",
    update: "Sign-in and navigation are working normally."
  },
  {
    name: "Payments API",
    status: "Degraded",
    update: "Payment confirmations may take longer than usual."
  },
  {
    name: "Notification Service",
    status: "Outage",
    update: "Email notifications are temporarily unavailable."
  }
];

const serviceList = document.getElementById("serviceList");
const filter = document.getElementById("statusFilter");

function renderServices(selectedStatus = "all") {
  serviceList.innerHTML = "";

  const filteredServices =
    selectedStatus === "all"
      ? services
      : services.filter(service => service.status === selectedStatus);

  filteredServices.forEach(service => {
    const card = document.createElement("div");
    card.classList.add("service-card");

    const statusClass = service.status.toLowerCase();

    card.innerHTML = `
      <div class="service-header">
        <h3>${service.name}</h3>
        <span class="badge ${statusClass}">
          ${service.status}
        </span>
      </div>
      <p>${service.update}</p>
    `;

    serviceList.appendChild(card);
  });
}

filter.addEventListener("change", () => {
  renderServices(filter.value);
});

renderServices();

const form = document.getElementById("incidentForm");
const message = document.getElementById("message");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const service = document.getElementById("serviceName").value;
  const summary = document.getElementById("incidentSummary").value.trim();

  if (!service || !summary) {
    message.textContent =
      "Please select a service and enter an incident summary.";
    message.className = "message error";
    return;
  }

  message.textContent =
    "Demo report submitted successfully. No data was sent.";
  message.className = "message success";

  form.reset();
});