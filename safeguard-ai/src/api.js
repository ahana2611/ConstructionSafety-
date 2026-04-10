const BASE_URL = "http://localhost:8000";

export const fetchViolations = () =>
    fetch(`${BASE_URL}/violations`).then(r => r.json());

export const fetchWorkers = () =>
    fetch(`${BASE_URL}/workers`).then(r => r.json());

const ws = new WebSocket("ws://localhost:8000/ws/alerts");
ws.onmessage = (event) => {
    const alert = JSON.parse(event.data);
    // push to your violation feed state
};