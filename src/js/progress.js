const STORAGE_KEY = "msp-training-progress";

export const KNOWN = "known";
export const UNKNOWN = "unknown";

function load() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? {};
  } catch {
    return {};
  }
}

let progress = load();

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Progress still works for the current session.
  }
}

export function getStatus(id) {
  return progress[id];
}

// Setting the current status again clears it.
export function toggleStatus(id, status) {
  if (progress[id] === status) delete progress[id];
  else progress[id] = status;
  save();
}

export function setStatus(id, status) {
  progress[id] = status;
  save();
}

export function resetProgress() {
  progress = {};
  save();
}
