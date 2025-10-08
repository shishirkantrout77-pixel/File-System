// Load data from localStorage on page load
function loadData() {
    let savedData = localStorage.getItem('spreadsheetData');
    if (savedData) {
        document.getElementById('dataTable').getElementsByTagName('tbody')[0].innerHTML = savedData;
    }
    filterTable();
}

// Save data to localStorage
function saveData() {
    let tbody = document.getElementById('dataTable').getElementsByTagName('tbody')[0];
    localStorage.setItem('spreadsheetData', tbody.innerHTML);
}

// Updated Filter Function
function filterTable() {
    let input = document.getElementById('searchInput');
    let filter = input.value.toUpperCase();
    let table = document.getElementById('dataTable');
    let tr = table.getElementsByTagName('tr');
    let visibleCount = 0;
    let totalRows = tr.length - 1;
    
    for (let i = 1; i < tr.length; i++) {
        let row = tr[i];
        let cells = row.getElementsByTagName('td');
        let found = false;
        
        for (let j = 0; j < cells.length - 1; j++) {
            let cell = cells[j];
            if (cell) {
                let textValue = cell.textContent || cell.innerText;
                if (textValue.toUpperCase().indexOf(filter) > -1) {
                    found = true;
                    break;
                }
            }
        }
        
        if (found) {
            row.style.display = '';
            visibleCount++;
        } else {
            row.style.display = 'none';
        }
    }
    
    let resultCountElement = document.getElementById('resultCount');
    if (totalRows === 0) {
        resultCountElement.innerHTML = '📊 No entries yet. Add your first entry above!';
    } else if (filter === '') {
        resultCountElement.innerHTML = '📊 Showing all ' + visibleCount + ' entries';
    } else {
        resultCountElement.innerHTML = '🔍 Found ' + visibleCount + ' result(s) for "' + input.value + '"';
    }
}

// Updated Add Data Function
function addData() {
    let name = document.getElementById('nameInput').value.trim();
    let email = document.getElementById('emailInput').value.trim();
    let date = document.getElementById('dateInput').value;
    let lunch = document.getElementById('lunchInput').value.trim();
    let dinner = document.getElementById('dinnerInput').value.trim();
    let phone = document.getElementById('phoneInput').value.trim();
    
    if (!name || !email || !date || !lunch || !dinner || !phone) {
        alert('Please fill in all fields!');
        return;
    }
    
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        alert('Please enter a valid email address!');
        return;
    }
    
    let table = document.getElementById('dataTable');
    let tbody = table.getElementsByTagName('tbody')[0];
    let newRow = tbody.insertRow();
    
    newRow.insertCell(0).innerHTML = name;
    newRow.insertCell(1).innerHTML = email;
    newRow.insertCell(2).innerHTML = date;
    newRow.insertCell(3).innerHTML = lunch;
    newRow.insertCell(4).innerHTML = dinner;
    newRow.insertCell(5).innerHTML = phone;
    newRow.insertCell(6).innerHTML = 
        '<button onclick="editData(this)" class="edit-btn">Edit</button>' +
        '<button onclick="deleteData(this)" class="delete-btn">Delete</button>';
    
    clearInputs();
    saveData(); // Save after adding
    filterTable();
    showSuccessMessage('Entry added successfully!');
}

// Updated Edit Data Function
function editData(button) {
    let row = button.parentNode.parentNode;
    let cells = row.getElementsByTagName('td');
    
    let nameInput = prompt('Enter updated name:', cells[0].innerHTML);
    let emailInput = prompt('Enter updated email:', cells[1].innerHTML);
    let dateInput = prompt('Enter updated date (YYYY-MM-DD):', cells[2].innerHTML);
    let lunchInput = prompt('Enter updated lunch:', cells[3].innerHTML);
    let dinnerInput = prompt('Enter updated dinner:', cells[4].innerHTML);
    let phoneInput = prompt('Enter updated phone:', cells[5].innerHTML);
    
    if (nameInput !== null && nameInput.trim() !== '') cells[0].innerHTML = nameInput.trim();
    if (emailInput !== null && emailInput.trim() !== '') cells[1].innerHTML = emailInput.trim();
    if (dateInput !== null && dateInput.trim() !== '') cells[2].innerHTML = dateInput.trim();
    if (lunchInput !== null && lunchInput.trim() !== '') cells[3].innerHTML = lunchInput.trim();
    if (dinnerInput !== null && dinnerInput.trim() !== '') cells[4].innerHTML = dinnerInput.trim();
    if (phoneInput !== null && phoneInput.trim() !== '') cells[5].innerHTML = phoneInput.trim();
    
    saveData(); // Save after editing
    filterTable();
}

// Updated Delete Data Function
function deleteData(button) {
    if (confirm('Are you sure you want to delete this row?')) {
        let row = button.parentNode.parentNode;
        row.parentNode.removeChild(row);
        saveData(); // Save after deleting
        filterTable();
        showSuccessMessage('Entry deleted successfully!');
    }
}

// Clear Input Fields
function clearInputs() {
    document.getElementById('nameInput').value = '';
    document.getElementById('emailInput').value = '';
    document.getElementById('dateInput').value = '';
    document.getElementById('lunchInput').value = '';
    document.getElementById('dinnerInput').value = '';
    document.getElementById('phoneInput').value = '';
}

// Show Success Message
function showSuccessMessage(message) {
    let resultCountElement = document.getElementById('resultCount');
    resultCountElement.innerHTML = '✅ ' + message;
    resultCountElement.style.background = 'linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%)';
    resultCountElement.style.borderLeft = '4px solid #2196F3';
    resultCountElement.style.color = '#0d47a1';
    
    setTimeout(function() {
        filterTable();
        resultCountElement.style.background = 'linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%)';
        resultCountElement.style.borderLeft = '4px solid #4CAF50';
        resultCountElement.style.color = '#2e7d32';
    }, 2000);
}

// Initialize on page load
window.onload = function() {
    loadData(); // Load saved data
}
