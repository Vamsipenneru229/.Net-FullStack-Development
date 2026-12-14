// State Management
const API_BASE_URL = "https://dummyjson.com/users";
const LIMIT = 10;

const state = {
  users: [],
  total: 0,
  skip: 0,
  currentPage: 1,
  viewMode: "cards", // 'cards' | 'table'
  searchQuery: "",
  genderFilter: "all",
  ageFilter: "all",
  departmentFilter: "all",
  sortBy: "default",
};

// DOM Selectors
const usersContainer = document.getElementById("usersContainer");
const loadingState = document.getElementById("loadingState");
const errorState = document.getElementById("errorState");
const errorMessage = document.getElementById("errorMessage");
const emptyState = document.getElementById("emptyState");
const paginationBar = document.getElementById("paginationBar");

// KPI Elements
const totalUsersCount = document.getElementById("totalUsersCount");
const pageUsersMeta = document.getElementById("pageUsersMeta");
const maleUsersCount = document.getElementById("maleUsersCount");
const maleUsersPct = document.getElementById("maleUsersPct");
const femaleUsersCount = document.getElementById("femaleUsersCount");
const femaleUsersPct = document.getElementById("femaleUsersPct");
const deptTotalBadge = document.getElementById("deptTotalBadge");
const departmentCountsContainer = document.getElementById("departmentCountsContainer");

// Controls
const searchInput = document.getElementById("searchInput");
const clearSearchBtn = document.getElementById("clearSearchBtn");
const genderFilter = document.getElementById("genderFilter");
const ageFilter = document.getElementById("ageFilter");
const departmentFilter = document.getElementById("departmentFilter");
const sortSelect = document.getElementById("sortSelect");
const resetFiltersBtn = document.getElementById("resetFiltersBtn");
const emptyResetBtn = document.getElementById("emptyResetBtn");
const refreshBtn = document.getElementById("refreshBtn");
const refreshIcon = document.getElementById("refreshIcon");
const retryBtn = document.getElementById("retryBtn");

// View Toggle
const cardViewBtn = document.getElementById("cardViewBtn");
const tableViewBtn = document.getElementById("tableViewBtn");

// Pagination Elements
const prevPageBtn = document.getElementById("prevPageBtn");
const nextPageBtn = document.getElementById("nextPageBtn");
const pageIndicator = document.getElementById("pageIndicator");
const paginationInfo = document.getElementById("paginationInfo");

// Modal Elements
const userModal = document.getElementById("userModal");
const modalAvatar = document.getElementById("modalAvatar");
const modalUserId = document.getElementById("modalUserId");
const modalUserName = document.getElementById("modalUserName");
const modalUserRole = document.getElementById("modalUserRole");
const modalBodyContent = document.getElementById("modalBodyContent");
const closeModalBtn = document.getElementById("closeModalBtn");
const closeModalFooterBtn = document.getElementById("closeModalFooterBtn");

/**
 * Fetch Users from DummyJSON API with limit and skip pagination
 */
async function fetchUsers() {
  showLoading(true);
  hideError();
  emptyState.classList.add("hidden");
  usersContainer.innerHTML = "";
  refreshIcon.classList.add("spinning");

  const url = `${API_BASE_URL}?limit=${LIMIT}&skip=${state.skip}`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP Error ${response.status}: Failed to fetch users from API.`);
    }

    const data = await response.json();

    if (!data || !Array.isArray(data.users)) {
      throw new Error("Invalid response structure received from DummyJSON API.");
    }

    state.users = data.users;
    state.total = data.total || data.users.length;

    populateDepartmentFilter(state.users);
    updateAnalytics(state.users, state.total);
    applyFiltersAndRender();
    updatePaginationUI();
  } catch (error) {
    console.error("Fetch Users Error:", error);
    showError(error.message || "Unable to connect to DummyJSON API. Please check your connection.");
  } finally {
    showLoading(false);
    refreshIcon.classList.remove("spinning");
  }
}

/**
 * Populate Department dropdown dynamically from fetched users
 */
function populateDepartmentFilter(users) {
  const previousValue = state.departmentFilter;
  const departments = Array.from(
    new Set(users.map((u) => u.company?.department).filter(Boolean))
  ).sort();

  departmentFilter.innerHTML = `<option value="all">All Departments</option>`;
  departments.forEach((dept) => {
    const option = document.createElement("option");
    option.value = dept;
    option.textContent = dept;
    departmentFilter.appendChild(option);
  });

  if (departments.includes(previousValue)) {
    departmentFilter.value = previousValue;
  } else {
    state.departmentFilter = "all";
    departmentFilter.value = "all";
  }
}

/**
 * Update KPI Summary Cards: Total, Gender-wise, and Department-wise counts
 */
function updateAnalytics(users, totalDirectoryUsers) {
  const pageCount = users.length;
  totalUsersCount.textContent = totalDirectoryUsers;
  pageUsersMeta.textContent = `Showing ${pageCount} users on page ${state.currentPage}`;

  const maleCount = users.filter((u) => u.gender?.toLowerCase() === "male").length;
  const femaleCount = users.filter((u) => u.gender?.toLowerCase() === "female").length;

  maleUsersCount.textContent = maleCount;
  femaleUsersCount.textContent = femaleCount;

  const malePct = pageCount ? Math.round((maleCount / pageCount) * 100) : 0;
  const femalePct = pageCount ? Math.round((femaleCount / pageCount) * 100) : 0;

  maleUsersPct.textContent = `${malePct}% of current page`;
  femaleUsersPct.textContent = `${femalePct}% of current page`;

  // Department-wise user count
  const deptMap = {};
  users.forEach((u) => {
    const dept = u.company?.department || "Unassigned";
    deptMap[dept] = (deptMap[dept] || 0) + 1;
  });

  const deptEntries = Object.entries(deptMap).sort((a, b) => b[1] - a[1]);
  deptTotalBadge.textContent = `${deptEntries.length} Depts`;

  departmentCountsContainer.innerHTML = "";
  if (deptEntries.length === 0) {
    departmentCountsContainer.innerHTML = `<span class="dept-pill-empty">No data</span>`;
    return;
  }

  deptEntries.forEach(([dept, count]) => {
    const pill = document.createElement("button");
    pill.type = "button";
    pill.className = "dept-pill";
    pill.title = `Filter by ${dept}`;
    pill.innerHTML = `${dept} <strong>${count}</strong>`;
    pill.addEventListener("click", () => {
      state.departmentFilter = dept;
      departmentFilter.value = dept;
      applyFiltersAndRender();
    });
    departmentCountsContainer.appendChild(pill);
  });
}

/**
 * Filter, Search, and Sort users, then render to DOM
 */
function applyFiltersAndRender() {
  let filtered = [...state.users];

  // 1. Search by First Name or Last Name
  const query = state.searchQuery.trim().toLowerCase();
  if (query) {
    filtered = filtered.filter((user) => {
      const first = (user.firstName || "").toLowerCase();
      const last = (user.lastName || "").toLowerCase();
      return first.includes(query) || last.includes(query);
    });
  }

  // 2. Filter by Gender
  if (state.genderFilter !== "all") {
    filtered = filtered.filter(
      (user) => (user.gender || "").toLowerCase() === state.genderFilter
    );
  }

  // 3. Filter by Age (Above 30 / Below 30)
  if (state.ageFilter === "above30") {
    filtered = filtered.filter((user) => Number(user.age) > 30);
  } else if (state.ageFilter === "below30") {
    filtered = filtered.filter((user) => Number(user.age) < 30);
  }

  // 4. Filter by Company Department
  if (state.departmentFilter !== "all") {
    filtered = filtered.filter(
      (user) => user.company?.department === state.departmentFilter
    );
  }

  // 5. Sorting
  switch (state.sortBy) {
    case "firstName-asc":
      filtered.sort((a, b) => a.firstName.localeCompare(b.firstName));
      break;
    case "firstName-desc":
      filtered.sort((a, b) => b.firstName.localeCompare(a.firstName));
      break;
    case "age-asc":
      filtered.sort((a, b) => Number(a.age) - Number(b.age));
      break;
    case "age-desc":
      filtered.sort((a, b) => Number(b.age) - Number(a.age));
      break;
    default:
      filtered.sort((a, b) => Number(a.id) - Number(b.id));
  }

  renderUsers(filtered);
}

/**
 * Render Users into DOM using document.createElement()
 */
function renderUsers(users) {
  usersContainer.innerHTML = "";

  if (users.length === 0) {
    usersContainer.classList.add("hidden");
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");
  usersContainer.classList.remove("hidden");

  if (state.viewMode === "cards") {
    usersContainer.className = "users-grid";
    users.forEach((user) => {
      const card = createUserCard(user);
      usersContainer.appendChild(card);
    });
  } else {
    usersContainer.className = "table-wrapper";
    const table = createUsersTable(users);
    usersContainer.appendChild(table);
  }
}

/**
 * Build an individual User Card element
 */
function createUserCard(user) {
  const card = document.createElement("article");
  card.className = "user-card";

  const fullAddress = formatAddress(user.address);
  const companyName = user.company?.name || "N/A";
  const department = user.company?.department || "General";
  const genderClass = (user.gender || "").toLowerCase() === "female" ? "female" : "male";

  card.innerHTML = `
    <div>
      <div class="card-top">
        <img
          src="${user.image}"
          alt="${user.firstName} ${user.lastName}"
          class="user-avatar"
          loading="lazy"
        />
        <div class="card-identity">
          <div class="card-badges">
            <span class="user-id-tag">#${user.id}</span>
            <span class="gender-badge ${genderClass}">${user.gender}</span>
          </div>
          <h3 class="user-name">${user.firstName} ${user.lastName}</h3>
          <p class="user-age-dept">${user.age} yrs &bull; ${department}</p>
        </div>
      </div>

      <div class="card-details">
        <div class="detail-row">
          <span class="detail-label">Email</span>
          <span class="detail-value">${user.email}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Phone</span>
          <span class="detail-value">${user.phone}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Company</span>
          <span class="detail-value">${companyName}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Address</span>
          <span class="detail-value">${fullAddress}</span>
        </div>
      </div>
    </div>

    <div class="card-actions">
      <button type="button" class="btn btn-details">View Details</button>
    </div>
  `;

  const viewBtn = card.querySelector(".btn-details");
  viewBtn.addEventListener("click", () => openUserModal(user));

  return card;
}

/**
 * Build Table view for users
 */
function createUsersTable(users) {
  const table = document.createElement("table");
  table.className = "users-table";

  const thead = document.createElement("thead");
  thead.innerHTML = `
    <tr>
      <th>ID</th>
      <th>User</th>
      <th>Age</th>
      <th>Gender</th>
      <th>Email</th>
      <th>Phone</th>
      <th>Company &amp; Dept</th>
      <th>Address</th>
      <th>Action</th>
    </tr>
  `;
  table.appendChild(thead);

  const tbody = document.createElement("tbody");
  users.forEach((user) => {
    const tr = document.createElement("tr");
    const genderClass = (user.gender || "").toLowerCase() === "female" ? "female" : "male";

    tr.innerHTML = `
      <td><strong>#${user.id}</strong></td>
      <td>
        <div class="table-user-cell">
          <img src="${user.image}" alt="${user.firstName}" class="table-avatar" />
          <div>
            <strong>${user.firstName} ${user.lastName}</strong>
          </div>
        </div>
      </td>
      <td>${user.age}</td>
      <td><span class="gender-badge ${genderClass}">${user.gender}</span></td>
      <td>${user.email}</td>
      <td>${user.phone}</td>
      <td>
        <div><strong>${user.company?.name || "N/A"}</strong></div>
        <small style="color: var(--text-muted)">${user.company?.department || ""}</small>
      </td>
      <td>${formatAddress(user.address)}</td>
      <td><button type="button" class="btn btn-secondary btn-sm">View Details</button></td>
    `;

    tr.querySelector("button").addEventListener("click", () => openUserModal(user));
    tbody.appendChild(tr);
  });

  table.appendChild(tbody);
  return table;
}

/**
 * Open Modal with Complete User Information
 */
function openUserModal(user) {
  modalAvatar.src = user.image;
  modalAvatar.alt = `${user.firstName} ${user.lastName}`;
  modalUserId.textContent = `User ID #${user.id}`;
  modalUserName.textContent = `${user.firstName} ${user.lastName}`;
  modalUserRole.textContent = `${user.company?.title || "Employee"} • ${user.company?.department || "General"}`;

  modalBodyContent.innerHTML = `
    <div class="modal-section">
      <h4>Personal Information</h4>
      <p class="modal-field"><strong>Full Name:</strong> ${user.firstName} ${user.maidenName ? `(${user.maidenName}) ` : ""}${user.lastName}</p>
      <p class="modal-field"><strong>Age:</strong> ${user.age} years</p>
      <p class="modal-field"><strong>Gender:</strong> ${user.gender}</p>
      <p class="modal-field"><strong>Birth Date:</strong> ${user.birthDate || "N/A"}</p>
      <p class="modal-field"><strong>Blood Group:</strong> ${user.bloodGroup || "N/A"}</p>
      <p class="modal-field"><strong>Username:</strong> @${user.username}</p>
    </div>

    <div class="modal-section">
      <h4>Contact &amp; Location</h4>
      <p class="modal-field"><strong>Email:</strong> ${user.email}</p>
      <p class="modal-field"><strong>Phone:</strong> ${user.phone}</p>
      <p class="modal-field"><strong>Address:</strong> ${formatAddress(user.address)}</p>
      <p class="modal-field"><strong>Postal Code:</strong> ${user.address?.postalCode || "N/A"}</p>
      <p class="modal-field"><strong>Country:</strong> ${user.address?.country || "United States"}</p>
    </div>

    <div class="modal-section full-width">
      <h4>Company &amp; Academic Details</h4>
      <p class="modal-field"><strong>Company Name:</strong> ${user.company?.name || "N/A"}</p>
      <p class="modal-field"><strong>Department:</strong> ${user.company?.department || "N/A"}</p>
      <p class="modal-field"><strong>Job Title:</strong> ${user.company?.title || "N/A"}</p>
      <p class="modal-field"><strong>Office Address:</strong> ${formatAddress(user.company?.address)}</p>
      <p class="modal-field"><strong>University:</strong> ${user.university || "N/A"}</p>
    </div>
  `;

  userModal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeUserModal() {
  userModal.classList.add("hidden");
  document.body.style.overflow = "";
}

/**
 * Helper to format address cleanly
 */
function formatAddress(addr) {
  if (!addr) return "N/A";
  const parts = [addr.address, addr.city, addr.state].filter(Boolean);
  return parts.join(", ");
}

/**
 * Pagination UI & Controls
 */
function updatePaginationUI() {
  const totalPages = Math.max(1, Math.ceil(state.total / LIMIT));
  const startItem = state.total === 0 ? 0 : state.skip + 1;
  const endItem = Math.min(state.skip + LIMIT, state.total);

  paginationInfo.textContent = `Showing ${startItem}–${endItem} of ${state.total} users`;
  pageIndicator.textContent = `Page ${state.currentPage} of ${totalPages}`;

  prevPageBtn.disabled = state.skip === 0;
  nextPageBtn.disabled = state.skip + LIMIT >= state.total;
}

function showLoading(isLoading) {
  if (isLoading) {
    loadingState.classList.remove("hidden");
    paginationBar.classList.add("hidden");
  } else {
    loadingState.classList.add("hidden");
    paginationBar.classList.remove("hidden");
  }
}

function showError(message) {
  errorMessage.textContent = message;
  errorState.classList.remove("hidden");
  usersContainer.classList.add("hidden");
  paginationBar.classList.add("hidden");
}

function hideError() {
  errorState.classList.add("hidden");
}

function resetAllFilters() {
  state.searchQuery = "";
  state.genderFilter = "all";
  state.ageFilter = "all";
  state.departmentFilter = "all";
  state.sortBy = "default";

  searchInput.value = "";
  clearSearchBtn.classList.add("hidden");
  genderFilter.value = "all";
  ageFilter.value = "all";
  departmentFilter.value = "all";
  sortSelect.value = "default";

  applyFiltersAndRender();
}

// Event Listeners
searchInput.addEventListener("input", (e) => {
  state.searchQuery = e.target.value;
  clearSearchBtn.classList.toggle("hidden", !state.searchQuery);
  applyFiltersAndRender();
});

clearSearchBtn.addEventListener("click", () => {
  state.searchQuery = "";
  searchInput.value = "";
  clearSearchBtn.classList.add("hidden");
  searchInput.focus();
  applyFiltersAndRender();
});

genderFilter.addEventListener("change", (e) => {
  state.genderFilter = e.target.value;
  applyFiltersAndRender();
});

ageFilter.addEventListener("change", (e) => {
  state.ageFilter = e.target.value;
  applyFiltersAndRender();
});

departmentFilter.addEventListener("change", (e) => {
  state.departmentFilter = e.target.value;
  applyFiltersAndRender();
});

sortSelect.addEventListener("change", (e) => {
  state.sortBy = e.target.value;
  applyFiltersAndRender();
});

resetFiltersBtn.addEventListener("click", resetAllFilters);
emptyResetBtn.addEventListener("click", resetAllFilters);

refreshBtn.addEventListener("click", () => {
  fetchUsers();
});

retryBtn.addEventListener("click", () => {
  fetchUsers();
});

prevPageBtn.addEventListener("click", () => {
  if (state.skip >= LIMIT) {
    state.skip -= LIMIT;
    state.currentPage -= 1;
    fetchUsers();
  }
});

nextPageBtn.addEventListener("click", () => {
  if (state.skip + LIMIT < state.total) {
    state.skip += LIMIT;
    state.currentPage += 1;
    fetchUsers();
  }
});

cardViewBtn.addEventListener("click", () => {
  state.viewMode = "cards";
  cardViewBtn.classList.add("active");
  tableViewBtn.classList.remove("active");
  applyFiltersAndRender();
});

tableViewBtn.addEventListener("click", () => {
  state.viewMode = "table";
  tableViewBtn.classList.add("active");
  cardViewBtn.classList.remove("active");
  applyFiltersAndRender();
});

closeModalBtn.addEventListener("click", closeUserModal);
closeModalFooterBtn.addEventListener("click", closeUserModal);

userModal.addEventListener("click", (e) => {
  if (e.target === userModal) {
    closeUserModal();
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !userModal.classList.contains("hidden")) {
    closeUserModal();
  }
});

// Initialize Dashboard on Page Load
document.addEventListener("DOMContentLoaded", fetchUsers);
