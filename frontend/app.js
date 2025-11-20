const API_URL = "http://backend-service:4000";

async function loadEvents() {
    const res = await fetch(`${API_URL}/events`);
    const events = await res.json();

    const container = document.getElementById("events-container");

    events.forEach(ev => {
        container.innerHTML += `
            <div class="event-card">
                <h2>${ev.title}</h2>
                <p><strong>Date:</strong> ${ev.date}</p>
                <p><strong>Location:</strong> ${ev.location}</p>
                <p>${ev.description}</p>
            </div>
        `;
    });
}

async function addEvent() {
    const eventData = {
        title: document.getElementById("title").value,
        date: document.getElementById("date").value,
        location: document.getElementById("location").value,
        description: document.getElementById("description").value,
    };

    const res = await fetch(`${API_URL}/events`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(eventData)
    });

    if (res.ok) {
        alert("Event added!");
        window.location.href = "index.html";
    }
}

if (window.location.pathname.includes("index.html")) {
    loadEvents();
}
