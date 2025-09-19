// Application State
const appState = {
    records: [],
    currentPage: 1,
    recordsPerPage: 10,
    sortColumn: '',
    sortDirection: 'asc',
    filteredRecords: [],
    selectedRecords: new Set(),
    
    init() {
        try {
            const compressedData = localStorage.getItem('insuranceRecords');
            if (compressedData) {
                const dataStr = LZString.decompress(compressedData);
                this.records = dataStr ? JSON.parse(dataStr) : [];
            } else {
                this.records = [];
            }
        } catch (e) {
            console.error('Error loading from localStorage:', e);
            this.records = [];
        }
        
        this.filteredRecords = [...this.records];
        this.updateStats();
        this.renderTable();
    },
    
    saveRecords() {
        try {
            const dataStr = JSON.stringify(this.records);
            const compressedData = LZString.compress(dataStr);
            
            // ตรวจสอบขนาดข้อมูลหลังบีบอัด
            if (compressedData.length > 4 * 1024 * 1024) { // 4MB
                showAlert('ข้อมูลมีขนาดใหญ่เกินไป กรุณาลบข้อมูลบางส่วน', 'danger');
                return false;
            }
            
            // แจ้งเตือนเมื่อข้อมูลใกล้เต็ม
            if (compressedData.length > 3 * 1024 * 1024) { // 3MB
                showAlert('ข้อมูลใกล้เต็มแล้ว กรุณาสำรองข้อมูลและลบข้อมูลที่ไม่จำเป็น', 'warning');
            }
            
            localStorage.setItem('insuranceRecords', compressedData);
            return true;
        } catch (e) {
            console.error('Error saving to localStorage:', e);
            showAlert('เกิดข้อผิดพลาดในการบันทึกข้อมูล', 'danger');
            return false;
        }
    },
    
    updateStats() {
        document.getElementById('totalRecords').textContent = this.records.length.toLocaleString('th-TH');
        
        // ใช้ requestIdleCallback สำหรับการคำนวณที่ไม่เร่งด่วน
        requestIdleCallback(() => {
            // คำนวณยอดรวมแบบแบตช์สำหรับข้อมูลขนาดใหญ่
            if (this.records.length > 1000) {
                this.calculateTotalAmountInBatches();
            } else {
                const totalAmount = this.records.reduce((sum, record) => sum + record.totalAmount, 0);
                document.getElementById('totalAmount').textContent = totalAmount.toLocaleString('th-TH', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                });
            }
        });
    },
    
    calculateTotalAmountInBatches() {
        const batchSize = 500;
        let totalAmount = 0;
        let currentIndex = 0;
        
        function processBatch() {
            const endIndex = Math.min(currentIndex + batchSize, appState.records.length);
            
            for (let i = currentIndex; i < endIndex; i++) {
                totalAmount += appState.records[i].totalAmount;
            }
            
            currentIndex = endIndex;
            
            if (currentIndex < appState.records.length) {
                // ใช้ setTimeout เพื่อไม่ให้บล็อก UI
                setTimeout(processBatch, 0);
            } else {
                document.getElementById('totalAmount').textContent = totalAmount.toLocaleString('th-TH', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                });
            }
        }
        
        processBatch();
    },
    
    renderTable() {
        const tableBody = document.querySelector('#tableRecords tbody');
        tableBody.innerHTML = '';
        
        // Apply search filter
        const searchTerm = document.getElementById('searchInput').value.toLowerCase().trim();
        this.filteredRecords = this.records.filter(record => {
            return Object.values(record).some(value => 
                String(value).toLowerCase().includes(searchTerm)
            );
        });
        
        // Apply advanced search filters
        const searchDateFrom = document.getElementById('searchDateFrom').value;
        const searchDateTo = document.getElementById('searchDateTo').value;
        const searchInsuranceType = document.getElementById('searchInsuranceType').value;
        
        if (searchDateFrom || searchDateTo || searchInsuranceType) {
            this.filteredRecords = this.filteredRecords.filter(record => {
                // Date range search
                let matchesDateRange = true;
                if (searchDateFrom || searchDateTo) {
                    const recordDate = new Date(record.recordDate);
                    if (searchDateFrom) {
                        const fromDate = new Date(searchDateFrom);
                        matchesDateRange = matchesDateRange && recordDate >= fromDate;
                    }
                    if (searchDateTo) {
                        const toDate = new Date(searchDateTo);
                        toDate.setHours(23, 59, 59, 999); // End of the day
                        matchesDateRange = matchesDateRange && recordDate <= toDate;
                    }
                }
                
                // Insurance type search
                let matchesInsuranceType = true;
                if (searchInsuranceType) {
                    matchesInsuranceType = record.insuranceType === searchInsuranceType;
                }
                
                return matchesDateRange && matchesInsuranceType;
            });
        }
        
        // Apply sorting
        if (this.sortColumn) {
            this.filteredRecords.sort((a, b) => {
                let aVal = a[this.sortColumn];
                let bVal = b[this.sortColumn];
                
                // Handle null or undefined values
                if (aVal === null || aVal === undefined) aVal = '';
                if (bVal === null || bVal === undefined) bVal = '';
                
                if (typeof aVal === 'string') {
                    aVal = aVal.toLowerCase();
                    bVal = bVal.toLowerCase();
                }
                
                if (this.sortDirection === 'asc') {
                    return aVal > bVal ? 1 : -1;
                } else {
                    return aVal < bVal ? 1 : -1;
                }
            });
        }
        
        // Pagination
        const totalPages = Math.ceil(this.filteredRecords.length / this.recordsPerPage);
        if (this.currentPage > totalPages && totalPages > 0) {
            this.currentPage = totalPages;
        }
        
        const startIndex = (this.currentPage - 1) * this.recordsPerPage;
        const endIndex = Math.min(startIndex + this.recordsPerPage, this.filteredRecords.length);
        
        // Update pagination info
        document.getElementById('showingStart').textContent = this.filteredRecords.length > 0 ? startIndex + 1 : 0;
        document.getElementById('showingEnd').textContent = endIndex;
        document.getElementById('totalRows').textContent = this.filteredRecords.length;
        
        // Create document fragment for better performance
        const fragment = document.createDocumentFragment();
        
        // Render rows with batch processing for large datasets
        const batchSize = 50;
        let currentBatch = 0;
        
        const renderBatch = () => {
            const batchStart = startIndex + currentBatch * batchSize;
            const batchEnd = Math.min(batchStart + batchSize, endIndex);
            
            for (let i = batchStart; i < batchEnd; i++) {
                const record = this.filteredRecords[i];
                const row = createTableRow(record);
                fragment.appendChild(row);
            }
            
            currentBatch++;
            
            if (batchStart < endIndex) {
                // Use requestAnimationFrame for smooth rendering
                requestAnimationFrame(renderBatch);
            } else {
                tableBody.appendChild(fragment);
                this.renderPagination(totalPages);
            }
        };
        
        // Start batch rendering
        renderBatch();
    },
    
    renderPagination(totalPages) {
        const paginationContainer = document.getElementById('pagination');
        paginationContainer.innerHTML = '';
        
        if (totalPages <= 1) return;
        
        // Previous button
        const prevBtn = document.createElement('button');
        prevBtn.innerHTML = '<i class="fas fa-chevron-left"></i>';
        prevBtn.disabled = this.currentPage === 1;
        prevBtn.onclick = () => {
            if (this.currentPage > 1) {
                this.currentPage--;
                this.renderTable();
            }
        };
        paginationContainer.appendChild(prevBtn);
        
        // Page numbers
        let startPage = Math.max(1, this.currentPage - 2);
        let endPage = Math.min(totalPages, startPage + 4);
        
        if (endPage - startPage < 4) {
            startPage = Math.max(1, endPage - 4);
        }
        
        for (let i = startPage; i <= endPage; i++) {
            const pageBtn = document.createElement('button');
            pageBtn.textContent = i;
            pageBtn.className = i === this.currentPage ? 'active' : '';
            pageBtn.onclick = () => {
                this.currentPage = i;
                this.renderTable();
            };
            paginationContainer.appendChild(pageBtn);
        }
        
        // Next button
        const nextBtn = document.createElement('button');
        nextBtn.innerHTML = '<i class="fas fa-chevron-right"></i>';
        nextBtn.disabled = this.currentPage === totalPages;
        nextBtn.onclick = () => {
            if (this.currentPage < totalPages) {
                this.currentPage++;
                this.renderTable();
            }
        };
        paginationContainer.appendChild(nextBtn);
    },
    
    sortTable(column) {
        if (this.sortColumn === column) {
            this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
        } else {
            this.sortColumn = column;
            this.sortDirection = 'asc';
        }
        
        this.renderTable();
    },
    
    filterTable() {
        this.currentPage = 1;
        this.renderTable();
    },
    
    changeRecordsPerPage() {
        this.recordsPerPage = parseInt(document.getElementById('recordsPerPage').value);
        this.currentPage = 1;
        this.renderTable();
    },
    
    toggleSelectAll() {
        const selectAll = document.getElementById('selectAll').checked;
        const checkboxes = document.querySelectorAll('#tableRecords tbody input[type="checkbox"]');
        
        this.selectedRecords.clear();
        
        checkboxes.forEach(checkbox => {
            checkbox.checked = selectAll;
            if (selectAll) {
                this.selectedRecords.add(parseInt(checkbox.dataset.id));
            }
        });
    }
};

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    appState.init();
    setupEventListeners();
});

// Setup event listeners
function setupEventListeners() {
    // Add event listeners for sorting
    document.querySelectorAll('th[data-sort]').forEach(th => {
        th.addEventListener('click', function() {
            const column = this.getAttribute('data-sort');
            appState.sortTable(column);
        });
    });
    
    // Add event listener for file input change
    const importFileInput = document.getElementById('importFile');
    if (importFileInput) {
        importFileInput.addEventListener('change', importData);
    }
    
    // Add event listener for search input
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        // Use debounce for better performance
        let searchTimeout;
        searchInput.addEventListener('input', function() {
            clearTimeout(searchTimeout);
            
            // ถ้าข้อมูลน้อยกว่า 100 รายการ ให้ค้นหาทันที
            if (appState.records.length < 100) {
                appState.filterTable();
            } else {
                // ถ้าข้อมูลมากให้ใช้ debounce
                searchTimeout = setTimeout(() => {
                    appState.filterTable();
                }, 300);
            }
        });
    }
    
    // Add event listener for records per page change
    const recordsPerPageSelect = document.getElementById('recordsPerPage');
    if (recordsPerPageSelect) {
        recordsPerPageSelect.addEventListener('change', function() {
            appState.changeRecordsPerPage();
        });
    }
    
    // Add event listener for select all checkbox
    const selectAllCheckbox = document.getElementById('selectAll');
    if (selectAllCheckbox) {
        selectAllCheckbox.addEventListener('change', function() {
            appState.toggleSelectAll();
        });
    }
    
    // Add event listeners for form field changes
    document.getElementById('memberLevel').addEventListener('change', toggleMemberCode);
    document.getElementById('docAddressType').addEventListener('change', toggleDocAddress);
    document.getElementById('useType').addEventListener('change', toggleOtherUseType);
    document.getElementById('insuranceType').addEventListener('change', togglePolicySub);
    document.getElementById('paymentType').addEventListener('change', togglePaymentPlan);
    
    // Add event listeners for premium and discount fields to auto-calculate total
    document.getElementById('premiumPRB').addEventListener('input', calcTotal);
    document.getElementById('discountPRB').addEventListener('input', calcTotal);
    document.getElementById('premiumVOL').addEventListener('input', calcTotal);
    document.getElementById('discountVOL').addEventListener('input', calcTotal);
    
    // Add event listener for payment month change
    const paymentMonthSelect = document.getElementById('paymentMonth');
    if (paymentMonthSelect) {
        paymentMonthSelect.addEventListener('change', function() {
            const paymentOtherField = document.getElementById('paymentOther');
            
            if (this.value === 'other') {
                document.getElementById('paymentOtherField').style.display = 'block';
                paymentOtherField.setAttribute('required', 'required');
            } else {
                document.getElementById('paymentOtherField').style.display = 'none';
                paymentOtherField.removeAttribute('required');
            }
        });
    }
    
    // Setup advanced search
    const advancedSearchForm = document.getElementById('advancedSearchForm');
    if (advancedSearchForm) {
        advancedSearchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            appState.filterTable();
        });
    }
}

// Create table row
function createTableRow(record) {
    const row = document.createElement('tr');
    
    // Checkbox
    const checkboxCell = document.createElement('td');
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.dataset.id = record.id;
    checkbox.checked = appState.selectedRecords.has(record.id);
    checkbox.addEventListener('change', function() {
        if (this.checked) {
            appState.selectedRecords.add(record.id);
        } else {
            appState.selectedRecords.delete(record.id);
        }
    });
    checkboxCell.appendChild(checkbox);
    row.appendChild(checkboxCell);
    
    // Customer name
    const nameCell = document.createElement('td');
    nameCell.textContent = record.custName;
    nameCell.setAttribute('data-full-text', record.custName);
    row.appendChild(nameCell);
    
    // Member level
    const memberLevelCell = document.createElement('td');
    memberLevelCell.textContent = record.memberLevel;
    memberLevelCell.setAttribute('data-full-text', record.memberLevel);
    row.appendChild(memberLevelCell);
    
    // Member code
    const memberCodeCell = document.createElement('td');
    memberCodeCell.textContent = record.memberCode || '-';
    memberCodeCell.setAttribute('data-full-text', record.memberCode || '-');
    row.appendChild(memberCodeCell);
    
    // Phone
    const phoneCell = document.createElement('td');
    phoneCell.textContent = record.phone;
    phoneCell.setAttribute('data-full-text', record.phone);
    row.appendChild(phoneCell);
    
    // Address
    const addressCell = document.createElement('td');
    addressCell.textContent = record.address || '-';
    addressCell.setAttribute('data-full-text', record.address || '-');
    row.appendChild(addressCell);
    
    // Plate
    const plateCell = document.createElement('td');
    plateCell.textContent = record.plate;
    plateCell.setAttribute('data-full-text', record.plate);
    row.appendChild(plateCell);
    
    // Model
    const modelCell = document.createElement('td');
    modelCell.textContent = record.model;
    modelCell.setAttribute('data-full-text', record.model);
    row.appendChild(modelCell);
    
    // Year
    const yearCell = document.createElement('td');
    yearCell.textContent = record.year;
    yearCell.setAttribute('data-full-text', record.year);
    row.appendChild(yearCell);
    
    // Insurance type
    const insuranceTypeCell = document.createElement('td');
    insuranceTypeCell.textContent = record.insuranceType;
    insuranceTypeCell.setAttribute('data-full-text', record.insuranceType);
    row.appendChild(insuranceTypeCell);
    
    // Total amount
    const totalAmountCell = document.createElement('td');
    totalAmountCell.textContent = record.totalAmount.toLocaleString('th-TH', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
    totalAmountCell.setAttribute('data-full-text', record.totalAmount.toLocaleString('th-TH', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }));
    row.appendChild(totalAmountCell);
    
    // Record date
    const recordDateCell = document.createElement('td');
    recordDateCell.textContent = record.recordDate;
    recordDateCell.setAttribute('data-full-text', record.recordDate);
    row.appendChild(recordDateCell);
    
    // Actions
    const actionsCell = document.createElement('td');
    actionsCell.className = 'action-buttons';
    
    const viewBtn = document.createElement('button');
    viewBtn.className = 'btn btn-info btn-sm';
    viewBtn.innerHTML = '<i class="fas fa-eye"></i>';
    viewBtn.title = 'ดูรายละเอียด';
    viewBtn.onclick = () => viewRecord(record.id);
    actionsCell.appendChild(viewBtn);
    
    const editBtn = document.createElement('button');
    editBtn.className = 'btn btn-warning btn-sm';
    editBtn.innerHTML = '<i class="fas fa-edit"></i>';
    editBtn.title = 'แก้ไข';
    editBtn.onclick = () => editRecord(record.id);
    actionsCell.appendChild(editBtn);
    
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'btn btn-danger btn-sm';
    deleteBtn.innerHTML = '<i class="fas fa-trash"></i>';
    deleteBtn.title = 'ลบ';
    deleteBtn.onclick = () => deleteRecord(record.id);
    actionsCell.appendChild(deleteBtn);
    
    row.appendChild(actionsCell);
    
    return row;
}