// UI Management functions

// Show alert
function showAlert(message, type = 'info') {
    const alertContainer = document.getElementById('alertContainer');
    
    // ตรวจสอบว่ามี alert เดิมอยู่หรือไม่ ถ้ามีให้ลบออกก่อน
    const existingAlert = alertContainer.querySelector('.alert');
    if (existingAlert) {
        existingAlert.remove();
    }
    
    const alert = document.createElement('div');
    alert.className = `alert alert-${type}`;
    
    let icon = '';
    switch (type) {
        case 'success':
            icon = '<i class="fas fa-check-circle"></i>';
            break;
        case 'danger':
            icon = '<i class="fas fa-exclamation-circle"></i>';
            break;
        case 'warning':
            icon = '<i class="fas fa-exclamation-triangle"></i>';
            break;
        case 'info':
            icon = '<i class="fas fa-info-circle"></i>';
            break;
    }
    
    alert.innerHTML = `
        ${icon}
        <span>${message}</span>
        <span class="close-alert" onclick="this.parentElement.remove()">&times;</span>
    `;
    
    alertContainer.appendChild(alert);
    
    // Auto remove after 5 seconds
    const timeoutId = setTimeout(() => {
        if (alert.parentElement) {
            alert.remove();
        }
    }, 5000);
    
    // เก็บ timeoutId ไว้ใน alert element เพื่อใช้ clear ถ้าจำเป็น
    alert.dataset.timeoutId = timeoutId;
    
    // Clear timeout when manually closed
    alert.querySelector('.close-alert').addEventListener('click', function() {
        clearTimeout(parseInt(alert.dataset.timeoutId));
    });
}

// Show/hide loading overlay
function showLoading(show) {
    document.getElementById('loadingOverlay').style.display = show ? 'flex' : 'none';
}

// Close modal
function closeModal() {
    document.getElementById('detailModal').style.display = 'none';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('detailModal');
    if (event.target === modal) {
        closeModal();
    }
}

// View record
function viewRecord(id) {
    const record = appState.records.find(r => r.id === id);
    if (!record) return;
    
    const modalBody = document.getElementById('modalBody');
    modalBody.innerHTML = '';
    
    // Personal info
    const personalSection = createDetailSection('ข้อมูลส่วนตัว', [
        { label: 'ชื่อลูกค้า', value: record.custName },
        { label: 'ระดับสมาชิก', value: record.memberLevel },
        { label: 'รหัสสมาชิก', value: record.memberCode || '-' },
        { label: 'เบอร์โทร', value: record.phone },
        { label: 'ที่อยู่', value: record.address || '-' },
        { label: 'ที่อยู่จัดส่งเอกสาร', value: record.docAddressType === 'ที่อยู่อื่น' ? record.docAddress : 'ตามบัตรประชาชน' }
    ]);
    modalBody.appendChild(personalSection);
    
    // Car info
    const carSection = createDetailSection('ข้อมูลรถ', [
        { label: 'ทะเบียนรถ', value: record.plate },
        { label: 'ยี่ห้อ/รุ่น', value: record.model },
        { label: 'ปีรถ', value: record.year },
        { label: 'เลขตัวถัง (VIN)', value: record.vin || '-' },
        { label: 'เลขเครื่องยนต์', value: record.engineNo || '-' },
        { label: 'ซีซี', value: record.cc || '-' },
        { label: 'จำนวนที่นั่ง', value: record.seat || '-' },
        { label: 'สีรถ', value: record.color || '-' },
        { label: 'อุปกรณ์ตกแต่ง', value: record.accessory || '-' },
        { label: 'ลักษณะการใช้งาน', value: record.useType === 'อื่นๆ' ? record.otherUseType : record.useType }
    ]);
    modalBody.appendChild(carSection);
    
    // Insurance info
    const insuranceInfo = [
        { label: 'ประเภทประกัน', value: record.insuranceType }
    ];
    
    if (record.policySubType) {
        insuranceInfo.push({ label: 'ประเภทประกันภาคสมัครใจ', value: record.policySubType });
    }
    
    const insuranceSection = createDetailSection('ข้อมูลประกันภัย', insuranceInfo);
    modalBody.appendChild(insuranceSection);
    
    // PRB info
    if (record.insuranceType === 'พรบ' || record.insuranceType === 'พรบ+สมัครใจ') {
        const prbSection = createDetailSection('ประกัน พ.ร.บ.', [
            { label: 'บริษัทประกัน', value: record.companyPRB || '-' },
            { label: 'เบี้ยประกัน', value: record.premiumPRB.toLocaleString('th-TH') + ' บาท' },
            { label: 'ส่วนลด', value: record.discountPRB.toLocaleString('th-TH') + ' บาท' },
            { label: 'วันเริ่มคุ้มครอง', value: record.startPRB || '-' },
            { label: 'วันหมดอายุ', value: record.endPRB || '-' }
        ]);
        modalBody.appendChild(prbSection);
    }
    
    // VOL info
    if (record.insuranceType === 'สมัครใจ' || record.insuranceType === 'พรบ+สมัครใจ') {
        const volSection = createDetailSection('ประกันภาคสมัครใจ', [
            { label: 'บริษัทประกัน', value: record.companyVOL || '-' },
            { label: 'ทุนประกันภัย', value: record.coverageVOL.toLocaleString('th-TH') + ' บาท' },
            { label: 'เบี้ยประกัน', value: record.premiumVOL.toLocaleString('th-TH') + ' บาท' },
            { label: 'ส่วนลด', value: record.discountVOL.toLocaleString('th-TH') + ' บาท' },
            { label: 'วันเริ่มคุ้มครอง', value: record.startVOL || '-' },
            { label: 'วันหมดอายุ', value: record.endVOL || '-' }
        ]);
        modalBody.appendChild(volSection);
    }
    
    // Payment info
    const paymentInfo = [
        { label: 'วิธีการชำระเงิน', value: record.paymentType },
        { label: 'ยอดรวมทั้งสิ้น', value: record.totalAmount.toLocaleString('th-TH', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' บาท' }
    ];
    
    if (record.paymentType === 'ผ่อนชำระ') {
        if (record.paymentMonth === 'other') {
            paymentInfo.push({ label: 'ระยะเวลาผ่อนชำระ', value: record.paymentOther + ' เดือน' });
        } else {
            paymentInfo.push({ label: 'ระยะเวลาผ่อนชำระ', value: record.paymentMonth });
        }
    }
    
    const paymentSection = createDetailSection('การชำระเงิน', paymentInfo);
    modalBody.appendChild(paymentSection);
    
    // Record info
    const recordSection = createDetailSection('ข้อมูลการบันทึก', [
        { label: 'วันที่บันทึก', value: record.recordDate }
    ]);
    modalBody.appendChild(recordSection);
    
    // Show modal
    document.getElementById('detailModal').style.display = 'block';
}

// Create detail section
function createDetailSection(title, items) {
    const section = document.createElement('div');
    section.innerHTML = `<h4 style="margin-bottom: 1rem; color: var(--primary-dark); font-size: 1.125rem;">${title}</h4>`;
    
    items.forEach(item => {
        const row = document.createElement('div');
        row.className = 'detail-row';
        
        const label = document.createElement('div');
        label.className = 'detail-label';
        label.textContent = item.label;
        
        const value = document.createElement('div');
        value.className = 'detail-value';
        value.textContent = item.value;
        
        row.appendChild(label);
        row.appendChild(value);
        section.appendChild(row);
    });
    
    return section;
}