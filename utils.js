// Utility functions

// Check for duplicate records
function checkDuplicateRecord(record, excludeId = null) {
    const duplicatePlate = appState.records.find(r => 
        r.id !== excludeId && r.plate === record.plate
    );
    
    const duplicatePhone = appState.records.find(r => 
        r.id !== excludeId && r.phone === record.phone
    );
    
    if (duplicatePlate) {
        return {
            type: 'plate',
            message: `ทะเบียนรถ ${record.plate} มีอยู่แล้วในระบบ (ชื่อลูกค้า: ${duplicatePlate.custName})`
        };
    }
    
    if (duplicatePhone) {
        return {
            type: 'phone',
            message: `เบอร์โทร ${record.phone} มีอยู่แล้วในระบบ (ชื่อลูกค้า: ${duplicatePhone.custName})`
        };
    }
    
    return null;
}

// Calculate total premium
function calcTotal() {
    const premiumPRB = parseFloat(document.getElementById('premiumPRB').value) || 0;
    const discountPRB = parseFloat(document.getElementById('discountPRB').value) || 0;
    const premiumVOL = parseFloat(document.getElementById('premiumVOL').value) || 0;
    const discountVOL = parseFloat(document.getElementById('discountVOL').value) || 0;
    
    // ตรวจสอบว่าค่าที่ได้เป็นตัวเลขและไม่ติดลบ
    if (premiumPRB < 0 || discountPRB < 0 || premiumVOL < 0 || discountVOL < 0) {
        showAlert('ค่าเบี้ยประกันและส่วนลดต้องไม่ติดลบ', 'warning');
        return;
    }
    
    const total = (premiumPRB - discountPRB) + (premiumVOL - discountVOL);
    document.getElementById('totalPremium').value = total.toFixed(2);
}

// Clear form
function clearForm() {
    document.getElementById('formInsurance').reset();
    document.getElementById('totalPremium').value = '0.00';
    
    // Reset conditional fields
    document.getElementById('memberCodeField').style.display = 'none';
    document.getElementById('docAddressField').style.display = 'none';
    document.getElementById('otherUseTypeField').style.display = 'none';
    document.getElementById('policySubField').style.display = 'none';
    document.getElementById('paymentMonthField').style.display = 'none';
    document.getElementById('paymentOtherField').style.display = 'none';
    
    // Clear error messages
    document.querySelectorAll('.error-message').forEach(el => el.textContent = '');
}

// Generate random data for testing
function generateRandomData() {
    const firstNames = ['สมชาย', 'สมหญิง', 'วิชัย', 'สุภาพร', 'นิติ', 'กิตติ', 'อรรถพล', 'ธนา', 'สุรศักดิ์', 'ชาติชาย'];
    const lastNames = ['ใจดี', 'รักษา', 'มีสุข', 'เกษมสุข', 'สุขใจ', 'พูลผล', 'วงศ์สิน', 'ศิริพงษ์', 'เจริญรุ่งเรือง', 'สมบูรณ์ทรัพย์'];
    const carBrands = ['Toyota', 'Honda', 'Isuzu', 'Mitsubishi', 'Nissan', 'Mazda', 'Ford', 'Chevrolet', 'BMW', 'Mercedes-Benz'];
    const carModels = ['Vios', 'City', 'Hilux', 'Triton', 'Almera', '3', 'Ranger', 'Colorado', '320i', 'C200'];
    const provinces = ['กทม.', 'เชียงใหม่', 'ขอนแก่น', 'ชลบุรี', 'สุราษฎร์ธานี', 'ภูเก็ต', 'นครราชสีมา', 'สงขลา', 'อุบลราชธานี', 'นครสวรรค์'];
    const insuranceCompanies = ['วิริยะประกันภัย', 'คุ้มภัยโตเกียวมารีน', 'กรุงเทพประกันภัย', 'เมืองไทยประกันภัย', 'ธนชาตประกันภัย'];
    
    const randomFirstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const randomLastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    const randomBrand = carBrands[Math.floor(Math.random() * carBrands.length)];
    const randomModel = carModels[Math.floor(Math.random() * carModels.length)];
    const randomProvince = provinces[Math.floor(Math.random() * provinces.length)];
    const randomInsurance = insuranceCompanies[Math.floor(Math.random() * insuranceCompanies.length)];
    const randomYear = 2015 + Math.floor(Math.random() * 9);
    const randomPremium = 5000 + Math.floor(Math.random() * 20000);
    const randomDiscount = Math.floor(Math.random() * 2000);
    
    // Fill form with random data
    document.getElementById('custName').value = `${randomFirstName} ${randomLastName}`;
    document.getElementById('phone').value = '0' + (Math.floor(Math.random() * 900000000) + 100000000);
    document.getElementById('address').value = `123/45 ถ.สุขุมวิท แขวงคลองเตย เขตวัฒนา กรุงเทพฯ 10110`;
    document.getElementById('plate').value = `${String.fromCharCode(65 + Math.floor(Math.random() * 26))}${String.fromCharCode(65 + Math.floor(Math.random() * 26))}-${Math.floor(Math.random() * 9000) + 1000}`;
    document.getElementById('model').value = `${randomBrand} ${randomModel}`;
    document.getElementById('year').value = randomYear;
    document.getElementById('vin').value = `VIN${Math.random().toString(36).substring(2, 10).toUpperCase()}`;
    document.getElementById('engineNo').value = `ENG${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
    document.getElementById('cc').value = 1500 + Math.floor(Math.random() * 2000);
    document.getElementById('seat').value = 5 + Math.floor(Math.random() * 3);
    document.getElementById('color').value = ['ขาว', 'ดำ', 'เทา', 'เงิน', 'น้ำเงิน', 'แดง'][Math.floor(Math.random() * 6)];
    document.getElementById('accessory').value = 'เครื่องเล่น MP3, กล้องติดรถยนต์';
    
    // Insurance data
    const insuranceType = ['พรบ', 'สมัครใจ', 'พรบ+สมัครใจ'][Math.floor(Math.random() * 3)];
    document.getElementById('insuranceType').value = insuranceType;
    togglePolicySub();
    
    if (insuranceType === 'สมัครใจ' || insuranceType === 'พรบ+สมัครใจ') {
        document.getElementById('policySubType').value = ['ประกันชั้น 1', 'ประกันชั้น 2+', 'ประกันชั้น 3+', 'ประกันชั้น 3'][Math.floor(Math.random() * 4)];
        document.getElementById('companyVOL').value = randomInsurance;
        document.getElementById('coverageVOL').value = 300000 + Math.floor(Math.random() * 700000);
        document.getElementById('premiumVOL').value = randomPremium;
        document.getElementById('discountVOL').value = randomDiscount;
    }
    
    if (insuranceType === 'พรบ' || insuranceType === 'พรบ+สมัครใจ') {
        document.getElementById('companyPRB').value = randomInsurance;
        document.getElementById('premiumPRB').value = 600 + Math.floor(Math.random() * 400);
        document.getElementById('discountPRB').value = Math.floor(Math.random() * 100);
    }
    
    // Payment type
    const paymentType = Math.random() > 0.5 ? 'เต็มจำนวน' : 'ผ่อนชำระ';
    document.getElementById('paymentType').value = paymentType;
    togglePaymentPlan();
    
    if (paymentType === 'ผ่อนชำระ') {
        document.getElementById('paymentMonth').value = ['3m', '6m', '10m'][Math.floor(Math.random() * 3)];
    }
    
    // Calculate total
    calcTotal();
    
    showAlert('สร้างข้อมูลตัวอย่างสำเร็จ', 'info');
}

// Toggle member code field based on membership level
function toggleMemberCode() {
    const memberLevel = document.getElementById('memberLevel').value;
    const memberCodeField = document.getElementById('memberCodeField');
    
    if (memberLevel === 'ไม่เป็นสมาชิก') {
        memberCodeField.style.display = 'none';
        document.getElementById('memberCode').removeAttribute('required');
    } else {
        memberCodeField.style.display = 'block';
        document.getElementById('memberCode').setAttribute('required', 'required');
    }
}

// Toggle document address field
function toggleDocAddress() {
    const docAddressType = document.getElementById('docAddressType').value;
    const docAddressField = document.getElementById('docAddressField');
    
    if (docAddressType === 'ที่อยู่อื่น') {
        docAddressField.style.display = 'block';
        document.getElementById('docAddress').setAttribute('required', 'required');
    } else {
        docAddressField.style.display = 'none';
        document.getElementById('docAddress').removeAttribute('required');
    }
}

// Toggle other use type field
function toggleOtherUseType() {
    const useType = document.getElementById('useType').value;
    const otherUseTypeField = document.getElementById('otherUseTypeField');
    
    if (useType === 'อื่นๆ') {
        otherUseTypeField.style.display = 'block';
        document.getElementById('otherUseType').setAttribute('required', 'required');
    } else {
        otherUseTypeField.style.display = 'none';
        document.getElementById('otherUseType').removeAttribute('required');
    }
}

// Toggle policy sub type field
function togglePolicySub() {
    const insuranceType = document.getElementById('insuranceType').value;
    const policySubField = document.getElementById('policySubField');
    
    if (insuranceType === 'สมัครใจ' || insuranceType === 'พรบ+สมัครใจ') {
        policySubField.style.display = 'block';
        document.getElementById('policySubType').setAttribute('required', 'required');
    } else {
        policySubField.style.display = 'none';
        document.getElementById('policySubType').removeAttribute('required');
    }
}

// Toggle payment plan fields
function togglePaymentPlan() {
    const paymentType = document.getElementById('paymentType').value;
    const paymentMonthField = document.getElementById('paymentMonthField');
    
    if (paymentType === 'ผ่อนชำระ') {
        paymentMonthField.style.display = 'block';
        document.getElementById('paymentMonth').setAttribute('required', 'required');
    } else {
        paymentMonthField.style.display = 'none';
        document.getElementById('paymentMonth').removeAttribute('required');
        document.getElementById('paymentOtherField').style.display = 'none';
        document.getElementById('paymentOther').removeAttribute('required');
    }
}

// Toggle payment other field
function togglePaymentOther() {
    const paymentMonth = document.getElementById('paymentMonth').value;
    const paymentOtherField = document.getElementById('paymentOtherField');
    
    if (paymentMonth === 'other') {
        paymentOtherField.style.display = 'block';
        document.getElementById('paymentOther').setAttribute('required', 'required');
    } else {
        paymentOtherField.style.display = 'none';
        document.getElementById('paymentOther').removeAttribute('required');
    }
}

// Add record
function addRecord() {
    if (!validateForm()) {
        showAlert('กรุณากรอกข้อมูลให้ครบถ้วน', 'danger');
        return;
    }
    
    const record = {
        id: Date.now(),
        custName: document.getElementById('custName').value.trim(),
        memberLevel: document.getElementById('memberLevel').value,
        memberCode: document.getElementById('memberCode').value.trim(),
        phone: document.getElementById('phone').value.trim(),
        address: document.getElementById('address').value.trim(),
        docAddressType: document.getElementById('docAddressType').value,
        docAddress: document.getElementById('docAddress').value.trim(),
        plate: document.getElementById('plate').value.trim(),
        model: document.getElementById('model').value.trim(),
        year: document.getElementById('year').value.trim(),
        vin: document.getElementById('vin').value.trim(),
        engineNo: document.getElementById('engineNo').value.trim(),
        cc: document.getElementById('cc').value.trim(),
        seat: document.getElementById('seat').value.trim(),
        color: document.getElementById('color').value.trim(),
        accessory: document.getElementById('accessory').value.trim(),
        useType: document.getElementById('useType').value,
        otherUseType: document.getElementById('otherUseType').value.trim(),
        insuranceType: document.getElementById('insuranceType').value,
        policySubType: document.getElementById('policySubType').value,
        companyPRB: document.getElementById('companyPRB').value,
        premiumPRB: parseFloat(document.getElementById('premiumPRB').value) || 0,
        discountPRB: parseFloat(document.getElementById('discountPRB').value) || 0,
        startPRB: document.getElementById('startPRB').value,
        endPRB: document.getElementById('endPRB').value,
        companyVOL: document.getElementById('companyVOL').value,
        coverageVOL: parseFloat(document.getElementById('coverageVOL').value) || 0,
        premiumVOL: parseFloat(document.getElementById('premiumVOL').value) || 0,
        discountVOL: parseFloat(document.getElementById('discountVOL').value) || 0,
        startVOL: document.getElementById('startVOL').value,
        endVOL: document.getElementById('endVOL').value,
        paymentType: document.getElementById('paymentType').value,
        paymentMonth: document.getElementById('paymentMonth').value,
        paymentOther: document.getElementById('paymentOther').value.trim(),
        totalAmount: parseFloat(document.getElementById('totalPremium').value) || 0,
        recordDate: new Date().toISOString().split('T')[0]
    };
    
    // ตรวจสอบข้อมูลซ้ำ
    const duplicate = checkDuplicateRecord(record);
    if (duplicate) {
        const confirmAdd = confirm(`${duplicate.message}\n\nต้องการบันทึกข้อมูลซ้ำหรือไม่?`);
        if (!confirmAdd) return;
    }
    
    appState.records.push(record);
    if (appState.saveRecords()) {
        appState.updateStats();
        appState.renderTable();
        clearForm();
        showAlert('บันทึกข้อมูลสำเร็จ', 'success');
        
        // Scroll to top of data section
        document.querySelector('.data-section').scrollIntoView({ behavior: 'smooth' });
    }
}

// Delete record
function deleteRecord(id) {
    if (confirm('คุณแน่ใจหรือไม่ว่าต้องการลบรายการนี้?')) {
        appState.records = appState.records.filter(r => r.id !== id);
        if (appState.saveRecords()) {
            appState.updateStats();
            appState.renderTable();
            showAlert('ลบข้อมูลสำเร็จ', 'success');
        }
    }
}

// Delete selected records
function deleteSelectedRecords() {
    if (appState.selectedRecords.size === 0) {
        showAlert('กรุณาเลือกรายการที่ต้องการลบ', 'warning');
        return;
    }
    
    if (confirm(`คุณแน่ใจหรือไม่ว่าต้องการลบรายการที่เลือก (${appState.selectedRecords.size} รายการ)?`)) {
        appState.records = appState.records.filter(r => !appState.selectedRecords.has(r.id));
        if (appState.saveRecords()) {
            appState.selectedRecords.clear();
            document.getElementById('selectAll').checked = false;
            appState.updateStats();
            appState.renderTable();
            showAlert('ลบข้อมูลสำเร็จ', 'success');
        }
    }
}

// Clear all data
function clearAllData() {
    if (confirm('คุณแน่ใจหรือไม่ว่าต้องการลบข้อมูลทั้งหมด? การกระทำนี้ไม่สามารถย้อนกลับได้')) {
        appState.records = [];
        localStorage.removeItem('insuranceRecords');
        appState.selectedRecords.clear();
        document.getElementById('selectAll').checked = false;
        appState.updateStats();
        appState.renderTable();
        showAlert('ลบข้อมูลทั้งหมดสำเร็จ', 'success');
    }
}

// Edit record
function editRecord(id) {
    const record = appState.records.find(r => r.id === id);
    if (!record) return;
    
    // Fill form with record data
    document.getElementById('custName').value = record.custName;
    document.getElementById('memberLevel').value = record.memberLevel;
    toggleMemberCode();
    document.getElementById('memberCode').value = record.memberCode || '';
    document.getElementById('phone').value = record.phone;
    document.getElementById('address').value = record.address || '';
    document.getElementById('docAddressType').value = record.docAddressType;
    toggleDocAddress();
    document.getElementById('docAddress').value = record.docAddress || '';
    document.getElementById('plate').value = record.plate;
    document.getElementById('model').value = record.model;
    document.getElementById('year').value = record.year;
    document.getElementById('vin').value = record.vin || '';
    document.getElementById('engineNo').value = record.engineNo || '';
    document.getElementById('cc').value = record.cc || '';
    document.getElementById('seat').value = record.seat || '';
    document.getElementById('color').value = record.color || '';
    document.getElementById('accessory').value = record.accessory || '';
    document.getElementById('useType').value = record.useType;
    toggleOtherUseType();
    document.getElementById('otherUseType').value = record.otherUseType || '';
    document.getElementById('insuranceType').value = record.insuranceType;
    togglePolicySub();
    document.getElementById('policySubType').value = record.policySubType || '';
    document.getElementById('companyPRB').value = record.companyPRB || '';
    document.getElementById('premiumPRB').value = record.premiumPRB;
    document.getElementById('discountPRB').value = record.discountPRB;
    document.getElementById('startPRB').value = record.startPRB || '';
    document.getElementById('endPRB').value = record.endPRB || '';
    document.getElementById('companyVOL').value = record.companyVOL || '';
    document.getElementById('coverageVOL').value = record.coverageVOL;
    document.getElementById('premiumVOL').value = record.premiumVOL;
    document.getElementById('discountVOL').value = record.discountVOL;
    document.getElementById('startVOL').value = record.startVOL || '';
    document.getElementById('endVOL').value = record.endVOL || '';
    document.getElementById('paymentType').value = record.paymentType;
    togglePaymentPlan();
    document.getElementById('paymentMonth').value = record.paymentMonth || '';
    document.getElementById('paymentOther').value = record.paymentOther || '';
    
    calcTotal();
    
    // Scroll to form
    document.querySelector('.form-section').scrollIntoView({ behavior: 'smooth' });
    
    showAlert('กรอกข้อมูลใหม่และกดบันทึกข้อมูลเพื่ออัปเดต', 'info');
    
    // Remove the record from the array temporarily
    appState.records = appState.records.filter(r => r.id !== id);
}

// Backup data
function backupData() {
    try {
        const dataStr = JSON.stringify(appState.records);
        const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
        
        const exportFileDefaultName = `insurance_backup_${new Date().toISOString().split('T')[0]}.json`;
        
        const linkElement = document.createElement('a');
        linkElement.setAttribute('href', dataUri);
        linkElement.setAttribute('download', exportFileDefaultName);
        linkElement.click();
        
        showAlert('สำรองข้อมูลสำเร็จ', 'success');
    } catch (e) {
        console.error('Backup error:', e);
        showAlert('เกิดข้อผิดพลาดในการสำรองข้อมูล', 'danger');
    }
}

// Import data
function importData(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    showLoading(true);
    
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            let data;
            const fileName = file.name.toLowerCase();
            
            if (fileName.endsWith('.json')) {
                data = JSON.parse(e.target.result);
                processImportedData(data);
            } else if (fileName.endsWith('.xlsx') || fileName.endsWith('.xls')) {
                const workbook = XLSX.read(e.target.result, { type: 'binary' });
                const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
                data = XLSX.utils.sheet_to_json(firstSheet);
                processImportedData(data);
            } else if (fileName.endsWith('.csv')) {
                const lines = e.target.result.split('\n');
                const headers = lines[0].split(',').map(h => h.replace(/"/g, ''));
                data = [];
                
                for (let i = 1; i < lines.length; i++) {
                    if (lines[i].trim() === '') continue;
                    
                    const values = lines[i].split(',').map(v => v.replace(/"/g, ''));
                    const obj = {};
                    
                    headers.forEach((header, index) => {
                        obj[header] = values[index] || '';
                    });
                    
                    data.push(obj);
                }
                processImportedData(data);
            } else {
                showAlert('รูปแบบไฟล์ไม่รองรับ', 'danger');
                showLoading(false);
            }
        } catch (error) {
            console.error('Import error:', error);
            showAlert('เกิดข้อผิดพลาดในการนำเข้าข้อมูล: ' + error.message, 'danger');
            showLoading(false);
        }
    };
    
    reader.onerror = function() {
        showAlert('เกิดข้อผิดพลาดในการอ่านไฟล์', 'danger');
        showLoading(false);
    };
    
    reader.readAsBinaryString(file);
}

function processImportedData(data) {
    if (!Array.isArray(data)) {
        showAlert('รูปแบบข้อมูลไม่ถูกต้อง', 'danger');
        showLoading(false);
        return;
    }
    
    try {
        const newRecords = data.map(item => ({
            id: Date.now() + Math.random(),
            custName: item['ชื่อลูกค้า'] || '',
            memberLevel: item['ระดับสมาชิก'] || 'ไม่เป็นสมาชิก',
            memberCode: item['รหัสสมาชิก'] || '',
            phone: item['เบอร์โทร'] || '',
            address: item['ที่อยู่'] || '',
            docAddressType: item['ที่อยู่จัดส่งเอกสาร'] === 'ตามบัตรประชาชน' ? 'ตามบัตรประชาชน' : 'ที่อยู่อื่น',
            docAddress: item['ที่อยู่จัดส่งเอกสาร'] === 'ตามบัตรประชาชน' ? '' : item['ที่อยู่จัดส่งเอกสาร'] || '',
            plate: item['ทะเบียนรถ'] || '',
            model: item['ยี่ห้อ/รุ่น'] || '',
            year: item['ปีรถ'] || '',
            vin: item['เลขตัวถัง (VIN)'] || '',
            engineNo: item['เลขเครื่องยนต์'] || '',
            cc: item['ซีซี'] || '',
            seat: item['จำนวนที่นั่ง'] || '',
            color: item['สีรถ'] || '',
            accessory: item['อุปกรณ์ตกแต่ง'] || '',
            useType: item['ลักษณะการใช้งาน'] || 'ใช้ส่วนบุคคล',
            otherUseType: item['ลักษณะการใช้งาน'] === 'ใช้ส่วนบุคคล' || item['ลักษณะการใช้งาน'] === 'รับจ้าง' ? '' : item['ลักษณะการใช้งาน'] || '',
            insuranceType: item['ประเภทประกัน'] || '',
            policySubType: item['ประเภทประกันภาคสมัครใจ'] || '',
            companyPRB: item['บริษัทประกัน พรบ.'] || '',
            premiumPRB: parseFloat(item['เบี้ย พรบ.']) || 0,
            discountPRB: parseFloat(item['ส่วนลด พรบ.']) || 0,
            startPRB: item['วันเริ่มคุ้มครอง พรบ.'] || '',
            endPRB: item['วันหมดอายุ พรบ.'] || '',
            companyVOL: item['บริษัทประกัน ภาคสมัครใจ'] || '',
            coverageVOL: parseFloat(item['ทุนประกันภัย']) || 0,
            premiumVOL: parseFloat(item['เบี้ยประกัน']) || 0,
            discountVOL: parseFloat(item['ส่วนลดประกัน']) || 0,
            startVOL: item['วันเริ่มคุ้มครอง ประกันภัยภาคสมัครใจ'] || '',
            endVOL: item['วันหมดอายุ ประกันภัยภาคสมัครใจ'] || '',
            paymentType: item['วิธีการชำระเงิน'] || 'เต็มจำนวน',
            paymentMonth: item['ระยะเวลาผ่อนชำระ'] || '',
            paymentOther: item['ระยะเวลาผ่อนชำระ'] || '',
            totalAmount: parseFloat(item['ยอดรวมทั้งสิ้น']) || 0,
            recordDate: item['วันที่บันทึก'] || new Date().toISOString().split('T')[0]
        }));
        
        appState.records = [...appState.records, ...newRecords];
        if (appState.saveRecords()) {
            appState.updateStats();
            appState.renderTable();
            showAlert(`นำเข้าข้อมูลสำเร็จ ${newRecords.length} รายการ`, 'success');
        } else {
            showAlert('ไม่สามารถบันทึกข้อมูลที่นำเข้าได้', 'danger');
        }
    } catch (error) {
        console.error('Data processing error:', error);
        showAlert('เกิดข้อผิดพลาดในการประมวลผลข้อมูล: ' + error.message, 'danger');
    } finally {
        showLoading(false);
        // Reset file input
        event.target.value = '';
    }
}

// Export to Excel
function exportExcel() {
    if (appState.records.length === 0) {
        showAlert('ไม่มีข้อมูลสำหรับส่งออก', 'warning');
        return;
    }
    
    showLoading(true);
    
    setTimeout(() => {
        const worksheet = XLSX.utils.json_to_sheet(appState.records.map(record => ({
            'ชื่อลูกค้า': record.custName,
            'ระดับสมาชิก': record.memberLevel,
            'รหัสสมาชิก': record.memberCode || '',
            'เบอร์โทร': record.phone,
            'ที่อยู่': record.address || '',
            'ที่อยู่จัดส่งเอกสาร': record.docAddressType === 'ที่อยู่อื่น' ? record.docAddress : 'ตามบัตรประชาชน',
            'ทะเบียนรถ': record.plate,
            'ยี่ห้อ/รุ่น': record.model,
            'ปีรถ': record.year,
            'เลขตัวถัง (VIN)': record.vin || '',
            'เลขเครื่องยนต์': record.engineNo || '',
            'ซีซี': record.cc || '',
            'จำนวนที่นั่ง': record.seat || '',
            'สีรถ': record.color || '',
            'อุปกรณ์ตกแต่ง': record.accessory || '',
            'ลักษณะการใช้งาน': record.useType === 'อื่นๆ' ? record.otherUseType : record.useType,
            'ประเภทประกัน': record.insuranceType,
            'ประเภทประกันภาคสมัครใจ': record.policySubType || '',
            'บริษัทประกัน พรบ.': record.companyPRB || '',
            'เบี้ย พรบ.': record.premiumPRB,
            'ส่วนลด พรบ.': record.discountPRB,
            'วันเริ่มคุ้มครอง พรบ.': record.startPRB || '',
            'วันหมดอายุ พรบ.': record.endPRB || '',
            'บริษัทประกัน ภาคสมัครใจ': record.companyVOL || '',
            'ทุนประกันภัย': record.coverageVOL,
            'เบี้ยประกัน': record.premiumVOL,
            'ส่วนลดประกัน': record.discountVOL,
            'วันเริ่มคุ้มครอง ประกันภัยภาคสมัครใจ': record.startVOL || '',
            'วันหมดอายุ ประกันภัยภาคสมัครใจ': record.endVOL || '',
            'วิธีการชำระเงิน': record.paymentType,
            'ระยะเวลาผ่อนชำระ': record.paymentType === 'ผ่อนชำระ' ? 
                (record.paymentMonth === 'other' ? record.paymentOther + ' เดือน' : record.paymentMonth) : '',
            'ยอดรวมทั้งสิ้น': record.totalAmount,
            'วันที่บันทึก': record.recordDate
        })));
        
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, 'Insurance Records');
        
        const fileName = `Insurance_Records_${new Date().toISOString().split('T')[0]}.xlsx`;
        XLSX.writeFile(workbook, fileName);
        
        showLoading(false);
        showAlert('ส่งออกข้อมูลเป็น Excel สำเร็จ', 'success');
    }, 500);
}

// Export to CSV
function exportCSV() {
    if (appState.records.length === 0) {
        showAlert('ไม่มีข้อมูลสำหรับส่งออก', 'warning');
        return;
    }
    
    showLoading(true);
    
    setTimeout(() => {
        const headers = [
            'ชื่อลูกค้า', 'ระดับสมาชิก', 'รหัสสมาชิก', 'เบอร์โทร', 'ที่อยู่', 
            'ที่อยู่จัดส่งเอกสาร', 'ทะเบียนรถ', 'ยี่ห้อ/รุ่น', 'ปีรถ', 'เลขตัวถัง (VIN)', 
            'เลขเครื่องยนต์', 'ซีซี', 'จำนวนที่นั่ง', 'สีรถ', 'อุปกรณ์ตกแต่ง', 
            'ลักษณะการใช้งาน', 'ประเภทประกัน', 'ประเภทประกันภาคสมัครใจ', 'บริษัทประกัน พรบ.', 
            'เบี้ย พรบ.', 'ส่วนลด พรบ.', 'วันเริ่มคุ้มครอง พรบ.', 'วันหมดอายุ พรบ.', 
            'บริษัทประกัน ภาคสมัครใจ', 'ทุนประกันภัย', 'เบี้ยประกัน', 'ส่วนลดประกัน', 
            'วันเริ่มคุ้มครอง ประกันภัยภาคสมัครใจ', 'วันหมดอายุ ประกันภัยภาคสมัครใจ', 
            'วิธีการชำระเงิน', 'ระยะเวลาผ่อนชำระ', 'ยอดรวมทั้งสิ้น', 'วันที่บันทึก'
        ];
        
        let csvContent = headers.join(',') + '\n';
        
        appState.records.forEach(record => {
            const row = [
                record.custName,
                record.memberLevel,
                record.memberCode || '',
                record.phone,
                record.address || '',
                record.docAddressType === 'ที่อยู่อื่น' ? record.docAddress : 'ตามบัตรประชาชน',
                record.plate,
                record.model,
                record.year,
                record.vin || '',
                record.engineNo || '',
                record.cc || '',
                record.seat || '',
                record.color || '',
                record.accessory || '',
                record.useType === 'อื่นๆ' ? record.otherUseType : record.useType,
                record.insuranceType,
                record.policySubType || '',
                record.companyPRB || '',
                record.premiumPRB,
                record.discountPRB,
                record.startPRB || '',
                record.endPRB || '',
                record.companyVOL || '',
                record.coverageVOL,
                record.premiumVOL,
                record.discountVOL,
                record.startVOL || '',
                record.endVOL || '',
                record.paymentType,
                record.paymentType === 'ผ่อนชำระ' ? 
                    (record.paymentMonth === 'other' ? record.paymentOther + ' เดือน' : record.paymentMonth) : '',
                record.totalAmount,
                record.recordDate
            ];
            
            csvContent += row.map(cell => `"${cell}"`).join(',') + '\n';
        });
        
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.setAttribute('href', url);
        link.setAttribute('download', `Insurance_Records_${new Date().toISOString().split('T')[0]}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        showLoading(false);
        showAlert('ส่งออกข้อมูลเป็น CSV สำเร็จ', 'success');
    }, 500);
}

// Print table
function printTable() {
    if (appState.records.length === 0) {
        showAlert('ไม่มีข้อมูลสำหรับพิมพ์', 'warning');
        return;
    }
    
    showLoading(true);
    
    setTimeout(() => {
        const printContent = document.createElement('div');
        printContent.innerHTML = `
            <h1 style="text-align: center; margin-bottom: 20px;">รายงานข้อมูลการขายประกันรถยนต์</h1>
            <p style="text-align: center; margin-bottom: 20px;">พิมพ์เมื่อ: ${new Date().toLocaleString('th-TH')}</p>
            <table style="width: 100%; border-collapse: collapse;">
                <thead>
                    <tr style="background-color: #f2f2f2;">
                        <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">ลำดับ</th>
                        <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">ชื่อลูกค้า</th>
                        <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">เบอร์โทร</th>
                        <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">ทะเบียนรถ</th>
                        <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">ยี่ห้อ/รุ่น</th>
                        <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">ปีรถ</th>
                        <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">ประเภทประกัน</th>
                        <th style="border: 1px solid #ddd; padding: 8px; text-align: right;">ยอดรวม (บาท)</th>
                        <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">วันที่บันทึก</th>
                    </tr>
                </thead>
                <tbody>
                    ${appState.filteredRecords.map((record, index) => `
                        <tr>
                            <td style="border: 1px solid #ddd; padding: 8px;">${index + 1}</td>
                            <td style="border: 1px solid #ddd; padding: 8px;">${record.custName}</td>
                            <td style="border: 1px solid #ddd; padding: 8px;">${record.phone}</td>
                            <td style="border: 1px solid #ddd; padding: 8px;">${record.plate}</td>
                            <td style="border: 1px solid #ddd; padding: 8px;">${record.model}</td>
                            <td style="border: 1px solid #ddd; padding: 8px;">${record.year}</td>
                            <td style="border: 1px solid #ddd; padding: 8px;">${record.insuranceType}</td>
                            <td style="border: 1px solid #ddd; padding: 8px; text-align: right;">${record.totalAmount.toLocaleString('th-TH', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                            <td style="border: 1px solid #ddd; padding: 8px;">${record.recordDate}</td>
                        </tr>
                    `).join('')}
                </tbody>
                <tfoot>
                    <tr style="background-color: #f2f2f2; font-weight: bold;">
                        <td colspan="7" style="border: 1px solid #ddd; padding: 8px; text-align: right;">รวมทั้งหมด</td>
                        <td style="border: 1px solid #ddd; padding: 8px; text-align: right;">${appState.filteredRecords.reduce((sum, record) => sum + record.totalAmount, 0).toLocaleString('th-TH', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                        <td style="border: 1px solid #ddd; padding: 8px;"></td>
                    </tr>
                </tfoot>
            </table>
        `;
        
        const printWindow = window.open('', '_blank');
        printWindow.document.write(`
            <html>
                <head>
                    <title>รายงานข้อมูลการขายประกันรถยนต์</title>
                    <style>
                        body { font-family: 'Sarabun', sans-serif; margin: 20px; }
                        table { width: 100%; border-collapse: collapse; margin-top: 20px; }
                        th, td { border: 1px solid #ddd; padding: 8px; }
                        th { background-color: #f2f2f2; text-align: left; }
                        @media print {
                            body { margin: 10px; }
                        }
                    </style>
                </head>
                <body>
                    ${printContent.innerHTML}
                </body>
            </html>
        `);
        printWindow.document.close();
        
        printWindow.onload = function() {
            printWindow.print();
            printWindow.close();
            showLoading(false);
        };
    }, 500);
}