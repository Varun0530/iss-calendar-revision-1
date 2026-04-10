const layout = document.getElementById("layoutRoot");
const menuToggle = document.getElementById("menuToggle");
const overlay = document.getElementById("overlay");
const primarySidebar = document.getElementById("primarySidebar");
const teamsItem = document.getElementById("teamsItem");
const teamsToggle = document.getElementById("teamsToggle");
const issToggle = document.getElementById("issToggle");
const issPanel = document.getElementById("issPanel");
const statusToggle = document.getElementById("statusToggle");
const employeeName = document.getElementById("employeeName");
const employeeMeta = document.getElementById("employeeMeta");
const monthLabel = document.getElementById("monthLabel");
const grid = document.querySelector(".grid");
const teamOptions = document.querySelectorAll(".team-option");
const shiftSelect = document.getElementById("shiftSelect");
const prevMonthBtn = document.getElementById("prevMonthBtn");
const nextMonthBtn = document.getElementById("nextMonthBtn");
const todayBtn = document.getElementById("todayBtn");
const profileTrigger = document.getElementById("profileTrigger");
const profilePopupBackdrop = document.getElementById("profilePopupBackdrop");
const profilePopupPanel = document.getElementById("profilePopupPanel");
const profilePopupClose = document.getElementById("profilePopupClose");
const popupName = document.getElementById("popupName");
const popupManager = document.getElementById("popupManager");
const popupUserId = document.getElementById("popupUserId");
const popupLocation = document.getElementById("popupLocation");
const popupShift = document.getElementById("popupShift");
const statusPopupBackdrop = document.getElementById("statusPopupBackdrop");
const statusPopupPanel = document.getElementById("statusPopupPanel");
const statusPopupClose = document.getElementById("statusPopupClose");
const statusPopupGrid = document.getElementById("statusPopupGrid");
const statusClearBtn = document.getElementById("statusClearBtn");
const dateStatusDropdown = document.getElementById("dateStatusDropdown");
const fromDateInput = document.getElementById("fromDateInput");
const toDateInput = document.getElementById("toDateInput");
const dateStatusOptions = document.getElementById("dateStatusOptions");
const dateStatusSearch = document.getElementById("dateStatusSearch");
const saveRangeStatusBtn = document.getElementById("saveRangeStatusBtn");
const clearRangeStatusBtn = document.getElementById("clearRangeStatusBtn");
const cancelRangeStatusBtn = document.getElementById("cancelRangeStatusBtn");

const mobileBreakpoint = window.matchMedia("(max-width: 980px)");
const employees = {
  pragati: { name: "Pragati Nemade", meta: "M | First Shift", manager: "Rajesh Kumar", userId: "TP-00127", location: "Chakan", shift: "First Shift", highlights: [2, 8, 15, 18, 23] },
  abhishek: { name: "Abhishek Bhera", meta: "M | Second Shift", manager: "Amit Sharma", userId: "TP-00111", location: "Pune", shift: "Second Shift", highlights: [4, 9, 13, 22, 29] },
  kiran: { name: "Kiran Shetty", meta: "M | First Shift", manager: "Neha Patil", userId: "TP-00138", location: "Mumbai", shift: "First Shift", highlights: [1, 6, 12, 19, 27] },
  sneha: { name: "Sneha Kulkarni", meta: "M | Second Shift", manager: "Rakesh Singh", userId: "TP-00145", location: "Chakan", shift: "Second Shift", highlights: [3, 10, 14, 21, 30] },
  rahul: { name: "Rahul Patil", meta: "M | First Shift", manager: "Priya Mehta", userId: "TP-00156", location: "Pune", shift: "First Shift", highlights: [5, 11, 16, 20, 28] }
};

const statusGroups = {
  Leaves: [
    { code: "H", label: "Holiday Bank / Public", bg: "#f4db63", border: "#d2bb44", text: "#4d3f09" },
    { code: "HF", label: "Half Day Off", bg: "#f7b8c4", border: "#d496a3", text: "#612635" },
    { code: "P", label: "Parental Leave", bg: "#cca8e2", border: "#a784c2", text: "#4a2a62" },
    { code: "SL", label: "Sick Leave", bg: "#ec8583", border: "#c86563", text: "#5f1f1e" },
    { code: "ML", label: "Medical Leave", bg: "#d791d9", border: "#b16cb5", text: "#56235a" },
    { code: "V", label: "Vacation / Annual Leave", bg: "#72d69d", border: "#53b17c", text: "#1d5035" },
    { code: "MA", label: "Medical Appointment", bg: "#f0a0a8", border: "#cc7d87", text: "#5f2330" }
  ],
  Unavailability: [
    { code: "K", label: "Comp Off", bg: "#f5bd67", border: "#d39747", text: "#5c360d" },
    { code: "T", label: "Training", bg: "#97d66c", border: "#75b84d", text: "#245015" },
    { code: "BT", label: "Business Trip", bg: "#66c7e4", border: "#47a5c3", text: "#15455a" },
    { code: "STA", label: "Short Term Assignment", bg: "#b89cec", border: "#967acf", text: "#3d2863" },
    { code: "WO", label: "Weekend Off", bg: "#d77f7f", border: "#b75f5f", text: "#581f1f" }
  ],
  Availability: [
    { code: "1HF", label: "1st Half", bg: "#f3cd89", border: "#d2ab67", text: "#5d3f13" },
    { code: "2HF", label: "2nd Half", bg: "#ead57b", border: "#c8b254", text: "#53410f" },
    { code: "BM", label: "Backup Monitoring", bg: "#73d5cf", border: "#52b1ab", text: "#184c48" },
    { code: "HC", label: "Holiday Coverage", bg: "#7894df", border: "#5a77bf", text: "#f2f7ff" },
    { code: "M1", label: "Monitoring Morning", bg: "#64a9ef", border: "#4887cb", text: "#123d72" },
    { code: "M2", label: "Monitoring Afternoon", bg: "#82c8ea", border: "#61a8cc", text: "#164865" },
    { code: "W", label: "Weekend Shift", bg: "#f3a47f", border: "#d07f5d", text: "#5d2f18" },
    { code: "WFH", label: "Work From Home", bg: "#8ad786", border: "#67b562", text: "#21501f" },
    { code: "WS", label: "Weekend Standby", bg: "#f1b28a", border: "#ce9067", text: "#60381a" }
  ],
  Others: [
    { code: "CP", label: "Chair Person", bg: "#f29a5c", border: "#cb7644", text: "#5e2f11" },
    { code: "DP", label: "Dispatcher", bg: "#9ca8e7", border: "#7b88c8", text: "#25306b" },
    { code: "JD", label: "Jury Duty", bg: "#d5b15a", border: "#b18f40", text: "#4f390e" }
  ]
};

const statusCodes = Object.values(statusGroups).flat();
const statusByCode = Object.fromEntries(statusCodes.map((s) => [s.code, s]));
const statusAssignments = {};
const baseMonthRef = new Date(2026, 3, 1);
const minMonthRef = new Date(2024, 9, 1);
const maxMonthRef = new Date(2027, 9, 1);
const todayRef = new Date();

let currentEmployeeKey = "pragati";
let currentViewDate = new Date(2026, 3, 1);
let selectedDateIso = null;
let pendingStatusCode = null;

function formatIsoDate(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, "0");
  const d = String(dateObj.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function monthLabelText(dateObj) {
  return dateObj.toLocaleDateString("en-US", { month: "long", year: "numeric" });
}

function assignmentKey(employeeKey, dateIso) {
  return `${employeeKey}|${dateIso}`;
}

function renderStatusPopupGrid() {
  const categories = Object.keys(statusGroups);
  statusPopupGrid.innerHTML = categories
    .map((category) => {
      const rows = statusGroups[category]
        .map(
          (status) => `
            <div class="status-table-item" title="${status.code} - ${status.label}">
              <span class="status-chip" style="background:${status.bg}; border-color:${status.border}; color:${status.text};">${status.code}</span>
              <span class="status-table-label">${status.label}</span>
            </div>
          `
        )
        .join("");
      return `<div class="status-category"><h4>${category}</h4><div class="status-category-list">${rows}</div></div>`;
    })
    .join("");
}

function renderDateStatusOptions(query = "") {
  const search = query.trim().toLowerCase();
  const categories = Object.keys(statusGroups);
  dateStatusOptions.innerHTML = categories
    .map((category) => {
      const filtered = statusGroups[category].filter((status) => {
        if (!search) {
          return true;
        }
        return status.code.toLowerCase().includes(search) || status.label.toLowerCase().includes(search);
      });
      if (filtered.length === 0) {
        return "";
      }

      const items = filtered
        .map(
          (status) => `
            <button class="status-option" data-status="${status.code}">
              <span class="status-chip" style="background:${status.bg}; border-color:${status.border}; color:${status.text};">${status.code}</span>
              <span class="status-option-label">${status.label}</span>
            </button>
          `
        )
        .join("");
      return `
        <div class="status-group-block">
          <div class="status-group-title">${category}</div>
          <div class="status-group-list">${items}</div>
        </div>
      `;
    })
    .join("");
}

function setPendingStatus(code) {
  pendingStatusCode = code;
  dateStatusOptions.querySelectorAll(".status-option").forEach((item) => {
    item.classList.toggle("selected", item.dataset.status === code);
  });
}

function openStatusPopup() {
  renderStatusPopupGrid();
  statusPopupBackdrop.classList.add("open");
  statusPopupBackdrop.setAttribute("aria-hidden", "false");
  statusClearBtn.style.display = "none";
  positionStatusPopup();
}

function closeStatusPopup() {
  statusPopupBackdrop.classList.remove("open");
  statusPopupBackdrop.setAttribute("aria-hidden", "true");
}

function positionStatusPopup() {
  if (mobileBreakpoint.matches) {
    statusPopupPanel.style.left = "50%";
    statusPopupPanel.style.top = "50%";
    statusPopupPanel.style.transform = "translate(-50%, -50%)";
    return;
  }

  const sidebarRect = primarySidebar.getBoundingClientRect();
  const toggleRect = statusToggle.getBoundingClientRect();
  const panelWidth = Math.min(860, window.innerWidth - 20);
  const panelHeight = Math.min(statusPopupPanel.offsetHeight || 560, window.innerHeight - 24);
  const headerBottom = document.querySelector(".page-header").getBoundingClientRect().bottom;

  let left = sidebarRect.left + 8;
  let top = toggleRect.top - 14;

  if (left + panelWidth > window.innerWidth - 12) {
    left = window.innerWidth - panelWidth - 12;
  }
  if (left < 8) {
    left = 8;
  }

  top = Math.max(headerBottom + 8, top);
  if (top + panelHeight > window.innerHeight - 10) {
    top = Math.max(headerBottom + 8, window.innerHeight - panelHeight - 12);
  }

  statusPopupPanel.style.left = `${left}px`;
  statusPopupPanel.style.top = `${top}px`;
  statusPopupPanel.style.transform = "";
}

function openDateDropdown(targetCell) {
  selectedDateIso = targetCell.dataset.dateIso;
  fromDateInput.value = selectedDateIso;
  toDateInput.value = selectedDateIso;
  pendingStatusCode = null;
  dateStatusSearch.value = "";
  renderDateStatusOptions("");

  const areaRect = targetCell.closest(".calendar-area").getBoundingClientRect();
  const cellRect = targetCell.getBoundingClientRect();
  dateStatusDropdown.classList.add("open");
  dateStatusDropdown.setAttribute("aria-hidden", "false");
  dateStatusDropdown.style.transform = "";

  const panelWidth = dateStatusDropdown.offsetWidth || 360;
  const panelHeight = dateStatusDropdown.offsetHeight || 520;
  let left = cellRect.left - areaRect.left + 10;
  let top = cellRect.bottom - areaRect.top + 8;

  const minViewportGap = 10;
  const viewportLeft = areaRect.left + left;
  const viewportTop = areaRect.top + top;
  const overRight = viewportLeft + panelWidth - (window.innerWidth - minViewportGap);
  const overBottom = viewportTop + panelHeight - (window.innerHeight - minViewportGap);

  if (overRight > 0) {
    left -= overRight;
  }
  if (areaRect.left + left < minViewportGap) {
    left = minViewportGap - areaRect.left;
  }
  if (overBottom > 0) {
    top -= overBottom;
  }
  if (areaRect.top + top < minViewportGap) {
    top = minViewportGap - areaRect.top;
  }

  dateStatusDropdown.style.left = `${Math.max(8, left)}px`;
  dateStatusDropdown.style.top = `${Math.max(8, top)}px`;
}

function closeDateDropdown() {
  dateStatusDropdown.classList.remove("open");
  dateStatusDropdown.setAttribute("aria-hidden", "true");
  selectedDateIso = null;
  pendingStatusCode = null;
}

function paintDateCell(cell, statusCode) {
  const status = statusByCode[statusCode];
  if (!status) {
    return;
  }

  cell.classList.add("status-applied");
  cell.classList.remove("employee-highlight");
  cell.dataset.statusCode = status.code;
  cell.title = `${status.code} - ${status.label}`;

  const existingBadge = cell.querySelector(".day-status-badge");
  if (existingBadge) {
    existingBadge.remove();
  }

  const badge = document.createElement("span");
  badge.className = "day-status-badge";
  badge.textContent = status.code;
  badge.style.background = status.bg;
  badge.style.borderColor = status.border;
  badge.style.color = status.text;
  cell.appendChild(badge);
}

function clearDateCellStatus(cell) {
  cell.classList.remove("status-applied");
  delete cell.dataset.statusCode;
  cell.title = "";
  const existingBadge = cell.querySelector(".day-status-badge");
  if (existingBadge) {
    existingBadge.remove();
  }
}

function applyStatusToRange(statusCode) {
  if (!fromDateInput.value || !toDateInput.value) {
    return;
  }
  const from = fromDateInput.value <= toDateInput.value ? fromDateInput.value : toDateInput.value;
  const to = fromDateInput.value <= toDateInput.value ? toDateInput.value : fromDateInput.value;

  grid.querySelectorAll(".day.in-month").forEach((cell) => {
    const iso = cell.dataset.dateIso;
    if (iso >= from && iso <= to) {
      statusAssignments[assignmentKey(currentEmployeeKey, iso)] = statusCode;
      paintDateCell(cell, statusCode);
    }
  });
}

function clearStatusInRange() {
  if (!fromDateInput.value || !toDateInput.value) {
    return;
  }
  const from = fromDateInput.value <= toDateInput.value ? fromDateInput.value : toDateInput.value;
  const to = fromDateInput.value <= toDateInput.value ? toDateInput.value : fromDateInput.value;

  grid.querySelectorAll(".day.in-month").forEach((cell) => {
    const iso = cell.dataset.dateIso;
    if (iso >= from && iso <= to) {
      delete statusAssignments[assignmentKey(currentEmployeeKey, iso)];
      clearDateCellStatus(cell);
    }
  });
  applyEmployeeHighlights();
}

function applyEmployeeHighlights() {
  const employee = employees[currentEmployeeKey];
  if (!employee) {
    return;
  }
  grid.querySelectorAll(".day.in-month").forEach((cell) => {
    cell.classList.remove("employee-highlight");
    const day = Number(cell.dataset.day);
    if (!cell.classList.contains("status-applied") && employee.highlights.includes(day)) {
      cell.classList.add("employee-highlight");
    }
  });
}

function renderCalendar() {
  const year = currentViewDate.getFullYear();
  const month = currentViewDate.getMonth();
  const firstOfMonth = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const mondayIndex = (firstOfMonth.getDay() + 6) % 7;
  const prevMonthDays = new Date(year, month, 0).getDate();
  const cells = [];

  for (let i = 0; i < 42; i += 1) {
    let dayNumber;
    let dateObj;
    let inMonth = false;
    if (i < mondayIndex) {
      dayNumber = prevMonthDays - mondayIndex + i + 1;
      dateObj = new Date(year, month - 1, dayNumber);
    } else if (i < mondayIndex + daysInMonth) {
      dayNumber = i - mondayIndex + 1;
      dateObj = new Date(year, month, dayNumber);
      inMonth = true;
    } else {
      dayNumber = i - (mondayIndex + daysInMonth) + 1;
      dateObj = new Date(year, month + 1, dayNumber);
    }
    const iso = formatIsoDate(dateObj);
    const classes = ["day", inMonth ? "in-month" : "outside-month"];
    if (inMonth && formatIsoDate(dateObj) === formatIsoDate(todayRef)) {
      classes.push("today");
    }
    const label = inMonth ? dayNumber : "";
    cells.push(`<div class="${classes.join(" ")}" data-day="${inMonth ? dayNumber : ""}" data-date-iso="${iso}">${label}</div>`);
  }

  grid.innerHTML = cells.join("");
  monthLabel.textContent = monthLabelText(currentViewDate);
  prevMonthBtn.disabled = currentViewDate <= minMonthRef;
  nextMonthBtn.disabled = currentViewDate >= maxMonthRef;

  grid.querySelectorAll(".day.in-month").forEach((cell) => {
    const key = assignmentKey(currentEmployeeKey, cell.dataset.dateIso);
    const assigned = statusAssignments[key];
    if (assigned) {
      paintDateCell(cell, assigned);
    }
  });
  applyEmployeeHighlights();
}

function changeMonth(delta) {
  const next = new Date(currentViewDate.getFullYear(), currentViewDate.getMonth() + delta, 1);
  if (next < minMonthRef || next > maxMonthRef) {
    return;
  }
  currentViewDate = next;
  renderCalendar();
}

function jumpToToday() {
  let target = new Date(todayRef.getFullYear(), todayRef.getMonth(), 1);
  if (target < minMonthRef) {
    target = new Date(minMonthRef);
  }
  if (target > maxMonthRef) {
    target = new Date(maxMonthRef);
  }
  currentViewDate = target;
  renderCalendar();
}

function updateDesktopState(isCollapsed) {
  layout.classList.toggle("menu-collapsed", isCollapsed);
  menuToggle.setAttribute("aria-expanded", String(!isCollapsed));
}

function openMobileMenu() {
  layout.classList.add("menu-open");
  menuToggle.setAttribute("aria-expanded", "true");
  document.body.style.overflow = "hidden";
}

function closeMobileMenu() {
  layout.classList.remove("menu-open");
  menuToggle.setAttribute("aria-expanded", "false");
  document.body.style.overflow = "";
}

function closePanels() {
  teamsItem.classList.remove("open");
  issPanel.parentElement.classList.remove("open");
  teamsToggle.setAttribute("aria-expanded", "false");
  issToggle.setAttribute("aria-expanded", "false");
}

function applyEmployee(employeeKey) {
  const selected = employees[employeeKey];
  if (!selected) {
    return;
  }
  currentEmployeeKey = employeeKey;
  employeeName.textContent = selected.name;
  employeeMeta.textContent = selected.meta;
  shiftSelect.value = selected.shift;
  renderCalendar();
  teamOptions.forEach((option) => {
    option.classList.toggle("active", option.dataset.employee === employeeKey);
  });
}

function updateProfilePopup() {
  const selected = employees[currentEmployeeKey];
  if (!selected) {
    return;
  }
  popupName.textContent = selected.name;
  popupManager.textContent = selected.manager;
  popupUserId.textContent = selected.userId;
  popupLocation.textContent = selected.location;
  popupShift.textContent = shiftSelect.value;
}

function positionProfilePopup() {
  const triggerRect = profileTrigger.getBoundingClientRect();
  const panelWidth = Math.min(370, window.innerWidth - 16);
  const panelHeight = 290;
  let left = triggerRect.right - panelWidth;
  let top = triggerRect.bottom + 8;
  if (left < 8) {
    left = 8;
  }
  if (left + panelWidth > window.innerWidth - 8) {
    left = window.innerWidth - panelWidth - 8;
  }
  if (top + panelHeight > window.innerHeight - 8) {
    top = Math.max(8, triggerRect.top - panelHeight - 8);
  }
  profilePopupPanel.style.left = `${left}px`;
  profilePopupPanel.style.top = `${top}px`;
}

function openProfilePopup() {
  updateProfilePopup();
  profilePopupBackdrop.classList.add("open");
  profilePopupBackdrop.setAttribute("aria-hidden", "false");
  positionProfilePopup();
}

function closeProfilePopup() {
  profilePopupBackdrop.classList.remove("open");
  profilePopupBackdrop.setAttribute("aria-hidden", "true");
}

function handleMenuToggle() {
  if (mobileBreakpoint.matches) {
    const isOpen = layout.classList.contains("menu-open");
    if (isOpen) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
    return;
  }
  const isCollapsed = layout.classList.contains("menu-collapsed");
  updateDesktopState(!isCollapsed);
}

function syncLayoutForViewport() {
  if (mobileBreakpoint.matches) {
    layout.classList.remove("menu-collapsed");
    menuToggle.setAttribute("aria-expanded", String(layout.classList.contains("menu-open")));
    return;
  }
  closeMobileMenu();
  menuToggle.setAttribute("aria-expanded", String(!layout.classList.contains("menu-collapsed")));
}

menuToggle.addEventListener("click", handleMenuToggle);
overlay.addEventListener("click", closeMobileMenu);

teamsToggle.addEventListener("click", () => {
  const currentlyOpen = teamsItem.classList.contains("open");
  closePanels();
  teamsItem.classList.toggle("open", !currentlyOpen);
  teamsToggle.setAttribute("aria-expanded", String(!currentlyOpen));
});

issToggle.addEventListener("click", () => {
  const issItem = issPanel.parentElement;
  const currentlyOpen = issItem.classList.contains("open");
  closePanels();
  issItem.classList.toggle("open", !currentlyOpen);
  issToggle.setAttribute("aria-expanded", String(!currentlyOpen));
});

statusToggle.addEventListener("click", openStatusPopup);
statusPopupClose.addEventListener("click", closeStatusPopup);
statusPopupBackdrop.addEventListener("click", (event) => {
  if (event.target === statusPopupBackdrop) {
    closeStatusPopup();
  }
});

grid.addEventListener("click", (event) => {
  const cell = event.target.closest(".day.in-month");
  if (!cell) {
    return;
  }
  openDateDropdown(cell);
});

dateStatusOptions.addEventListener("click", (event) => {
  const button = event.target.closest(".status-option");
  if (!button) {
    return;
  }
  setPendingStatus(button.dataset.status);
});

dateStatusSearch.addEventListener("input", () => {
  renderDateStatusOptions(dateStatusSearch.value);
});

saveRangeStatusBtn.addEventListener("click", () => {
  if (!pendingStatusCode) {
    return;
  }
  applyStatusToRange(pendingStatusCode);
  closeDateDropdown();
});

clearRangeStatusBtn.addEventListener("click", () => {
  clearStatusInRange();
  closeDateDropdown();
});
cancelRangeStatusBtn.addEventListener("click", closeDateDropdown);

prevMonthBtn.addEventListener("click", () => changeMonth(-1));
nextMonthBtn.addEventListener("click", () => changeMonth(1));
todayBtn.addEventListener("click", jumpToToday);

teamOptions.forEach((option) => {
  option.addEventListener("click", () => {
    applyEmployee(option.dataset.employee);
    if (mobileBreakpoint.matches) {
      closeMobileMenu();
    }
  });
});

shiftSelect.addEventListener("change", () => {
  employeeMeta.textContent = `M | ${shiftSelect.value}`;
  updateProfilePopup();
});

profileTrigger.addEventListener("click", openProfilePopup);
profilePopupClose.addEventListener("click", closeProfilePopup);
profilePopupBackdrop.addEventListener("click", (event) => {
  if (event.target === profilePopupBackdrop) {
    closeProfilePopup();
  }
});

document.addEventListener("click", (event) => {
  const insideCell = event.target.closest(".day.in-month");
  const insideDropdown = event.target.closest("#dateStatusDropdown");
  if (!insideCell && !insideDropdown) {
    closeDateDropdown();
  }
});

window.addEventListener("resize", () => {
  if (profilePopupBackdrop.classList.contains("open")) {
    positionProfilePopup();
  }
  if (statusPopupBackdrop.classList.contains("open")) {
    positionStatusPopup();
  }
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMobileMenu();
    closePanels();
    closeStatusPopup();
    closeDateDropdown();
    closeProfilePopup();
  }
});

mobileBreakpoint.addEventListener("change", syncLayoutForViewport);
applyEmployee("pragati");
updateProfilePopup();
syncLayoutForViewport();
