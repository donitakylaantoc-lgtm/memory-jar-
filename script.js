const form = document.getElementById("memory-form");
const titleInput = document.getElementById("memory-title");
const dateInput = document.getElementById("memory-date");
const noteInput = document.getElementById("memory-note");
const moodInput = document.getElementById("memory-mood");
const memoryList = document.getElementById("memory-list");
const memoryCount = document.getElementById("memory-count");
const formMessage = document.getElementById("form-message");

const STORAGE_KEY = "memoryJarEntries";
let memories = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

// Set today's date as the default date.
dateInput.value = new Date().toISOString().split("T")[0];

function saveMemories() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(memories));
}

function displayMemories() {
  memoryCount.textContent = memories.length;

  if (memories.length === 0) {
    memoryList.innerHTML = `
      <div class="empty-state">
        <span>♡</span>
        <h3>Your jar is waiting</h3>
        <p>Save your first memory and it will appear here.</p>
      </div>`;
    return;
  }

  memoryList.innerHTML = "";

  memories.forEach((memory) => {
    const card = document.createElement("article");
    card.className = "memory-card";

    const top = document.createElement("div");
    top.className = "card-top";

    const date = document.createElement("span");
    date.className = "card-date";
    date.textContent = formatDate(memory.date);

    const mood = document.createElement("span");
    mood.className = "card-mood";
    mood.textContent = memory.mood;

    const heading = document.createElement("h3");
    heading.textContent = memory.title;

    const note = document.createElement("p");
    note.textContent = memory.note;

    const removeButton = document.createElement("button");
    removeButton.className = "delete-button";
    removeButton.type = "button";
    removeButton.textContent = "Remove memory";
    removeButton.addEventListener("click", () => deleteMemory(memory.id));

    top.append(date, mood);
    card.append(top, heading, note, removeButton);
    memoryList.appendChild(card);
  });
}

function formatDate(dateString) {
  const date = new Date(dateString + "T00:00:00");
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric"
  });
}

function deleteMemory(id) {
  memories = memories.filter((memory) => memory.id !== id);
  saveMemories();
  displayMemories();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const newMemory = {
    id: Date.now(),
    title: titleInput.value.trim(),
    date: dateInput.value,
    note: noteInput.value.trim(),
    mood: moodInput.value
  };

  if (!newMemory.title || !newMemory.date || !newMemory.note) {
    formMessage.textContent = "Please complete all the fields.";
    return;
  }

  memories.unshift(newMemory);
  saveMemories();
  displayMemories();

  form.reset();
  dateInput.value = new Date().toISOString().split("T")[0];
  formMessage.textContent = "Your memory has been saved to the jar! ♡";
});

displayMemories();
