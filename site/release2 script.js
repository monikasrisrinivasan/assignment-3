const services = [
  {
    name: "Employee Portal",
    status: "Operational",
    update: "Sign-in and navigation are working normally."
  },
  {
    name: "Payments API",
    status: "Operational",
    update: "Payment processing and confirmations are working normally."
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

  const filtered =
    selectedStatus === "all"
      ? services
      : services.filter(
          service => service.status === selectedStatus
        );

  filtered.forEach(service => {

    const card = document.createElement("div");

    card.className = "service-card";

    card.innerHTML = `
      <h3>${service.name}</h3>
      <br>
      <span class="badge ${service.status.toLowerCase()}">
        ${service.status}
      </span>
      <p style="margin-top:10px;">
        ${service.update}
      </p>
    `;

    serviceList.appendChild(card);
  });
}

filter.addEventListener("change", () => {
  renderServices(filter.value);
});

renderServices();

const form = document.getElementById("incident-form");
const message = document.getElementById("message");

form.addEventListener("submit", function(event){

  event.preventDefault();

  const service =
    document.getElementById("serviceName").value;

  const incident =
    document.getElementById("incidentSummary").value.trim();

  if(!service || !incident){

    message.style.color = "red";

    message.textContent =
      "Please complete all required fields.";

    return;
  }

  message.style.color = "green";

  message.textContent =
    "Demo report submitted successfully.";

  form.reset();
});