// ==========================================
// Generate fake users data
// ==========================================

const users = [];

// Create 50 users
for (let i = 1; i <= 50; i++) {
    users.push(`User ${i}`);
}

let currentData=users;
// ==========================================
// Pagination configuration
// ==========================================

// Number of items shown per page
const itemsPerPage = 5;

// Current active page
let currentPage = 1;
// ==========================================
// Display users for current page
// ==========================================

function renderPagination(data) {
 // Calculate total number of pages
const totalPages = Math.ceil(data.length / itemsPerPage);
    // Calculate starting index
    const start = (currentPage - 1) * itemsPerPage;

    // Calculate ending index
    const end = start + itemsPerPage;

    // Get only users for current page
    const paginatedData = data.slice(start, end);

    // Render users into HTML
    document.getElementById('items').innerHTML =
        paginatedData
            .map(item => `<div class="user-card">${item}</div>`)
            .join('');

    // Show pagination info
    document.getElementById('info').innerText =
        `Showing ${start + 1}-${Math.min(end, data.length)} of ${data.length} items`;

// ==========================================
// Create pagination buttons
// ==========================================
    let buttons = "";

    // Generate page number buttons
    for (let i = 1; i <= totalPages; i++) {

        buttons += `
        <button
            onclick="changePage(${i})"
            class="${currentPage === i ? 'active' : ''}"
        >
            ${i}
        </button>
        `;
    }

    // Render previous, page numbers and next buttons
    document.getElementById('pagination').innerHTML =

        // Previous button
        `
        <button
            onclick="changePage(${currentPage - 1})"
            ${currentPage === 1 ? 'disabled' : ''}
        >
            Previous
        </button>
        `

        +

        // Page number buttons
        buttons

        +

        // Next button
        `
        <button
            onclick="changePage(${currentPage + 1})"
            ${currentPage === totalPages ? 'disabled' : ''}
        >
            Next
        </button>
        `;
}


// ==========================================
// Change page
// ==========================================

function changePage(page) {
const totalPages = Math.ceil(currentData.length / itemsPerPage);
    // Prevent invalid page numbers
    if (page < 1 || page > totalPages) {
        return;
    }

    // Update current page
    currentPage = page;

    // Re-render users
    renderPagination(currentData);
}


// ==========================================
// Initial render
// ==========================================

// Display first page users initially
renderPagination(currentData);