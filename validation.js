// Validation functions

// Validate license plate
function validatePlate(plate) {
    // ลบช่องว่างและแปลงเป็นตัวพิมพ์ใหญ่
    plate = plate.replace(/\s+/g, '').toUpperCase();
    
    // รูปแบบทะเบียนรถที่ถูกต้อง
    const patterns = [
        /^[ก-ฮ]{2}\d{4}$/,           // กข1234
        /^[ก-ฮ]{3}\d{3}$/,           // กกก123
        /^\d{2}[ก-ฮ]{2}\d{4}$/,      // 12กข1234
        /^\d{2}[ก-ฮ]{3}\d{3}$/,      // 12กกก123
        /^\d{3}[ก-ฮ]{2}\d{3}$/,      // 123กข123
        /^[ก-ฮ]\d{6}$/,              // ก123456
        /^\d{7}$/                    // 1234567
    ];
    
    return patterns.some(pattern => pattern.test(plate));
}

// Validate date range
function validateDateRange(startDate, endDate, fieldName) {
    if (!startDate || !endDate) return true;
    
    const start = new Date(startDate);
    const end = new Date(endDate);
    const today = new Date();
    
    if (start > end) {
        document.getElementById(`${fieldName}-error`).textContent = 'วันที่สิ้นสุดต้องมาหลังวันที่เริ่มต้น';
        return false;
    }
    
    if (start < today) {
        document.getElementById(`${fieldName}-error`).textContent = 'วันที่เริ่มต้นต้องไม่เป็นวันในอดีต';
        return false;
    }
    
    return true;
}

// Validate form
function validateForm() {
    let isValid = true;
    
    // Clear previous error messages
    document.querySelectorAll('.error-message').forEach(el => el.textContent = '');
    
    // Validate customer name
    const custName = document.getElementById('custName').value.trim();
    if (!custName) {
        document.getElementById('custName-error').textContent = 'กรุณากรอกชื่อลูกค้า';
        isValid = false;
    } else if (custName.length < 2) {
        document.getElementById('custName-error').textContent = 'ชื่อลูกค้าต้องมีอย่างน้อย 2 ตัวอักษร';
        isValid = false;
    }
    
    // Validate phone number
    const phone = document.getElementById('phone').value.trim();
    const phoneRegex = /^(0[2-9]\d{7}|0[689]\d{8})$/; // บ้านและมือถือ
    if (!phone) {
        document.getElementById('phone-error').textContent = 'กรุณากรอกเบอร์โทร';
        isValid = false;
    } else if (!phoneRegex.test(phone)) {
        document.getElementById('phone-error').textContent = 'รูปแบบเบอร์โทรไม่ถูกต้อง (ตัวอย่าง: 02xxxxxxx, 08xxxxxxxx, 09xxxxxxxx)';
        isValid = false;
    }
    
    // Validate plate number
    const plate = document.getElementById('plate').value.trim();
    if (!plate) {
        document.getElementById('plate-error').textContent = 'กรุณากรอกทะเบียนรถ';
        isValid = false;
    } else if (!validatePlate(plate)) {
        document.getElementById('plate-error').textContent = 'รูปแบบทะเบียนรถไม่ถูกต้อง';
        isValid = false;
    }
    
    // Validate car model
    const model = document.getElementById('model').value.trim();
    if (!model) {
        document.getElementById('model-error').textContent = 'กรุณากรอกยี่ห้อ/รุ่นรถ';
        isValid = false;
    }
    
    // Validate car year
    const year = document.getElementById('year').value.trim();
    const currentYear = new Date().getFullYear();
    if (!year) {
        document.getElementById('year-error').textContent = 'กรุณากรอกปีรถ';
        isValid = false;
    } else if (isNaN(year) || year < 1900 || year > currentYear + 1) {
        document.getElementById('year-error').textContent = `ปีรถต้องอยู่ระหว่าง 1900 - ${currentYear + 1}`;
        isValid = false;
    }
    
    // Validate insurance type
    const insuranceType = document.getElementById('insuranceType').value;
    if (!insuranceType) {
        document.getElementById('insuranceType-error').textContent = 'กรุณาเลือกประเภทประกัน';
        isValid = false;
    }
    
    // Validate member code if member level is selected
    const memberLevel = document.getElementById('memberLevel').value;
    const memberCode = document.getElementById('memberCode').value.trim();
    if (memberLevel !== 'ไม่เป็นสมาชิก' && !memberCode) {
        document.getElementById('memberCode-error').textContent = 'กรุณากรอกรหัสสมาชิก';
        isValid = false;
    }
    
    // Validate premium amounts
    const premiumPRB = parseFloat(document.getElementById('premiumPRB').value) || 0;
    const premiumVOL = parseFloat(document.getElementById('premiumVOL').value) || 0;
    
    if (insuranceType === 'พรบ' && premiumPRB <= 0) {
        document.getElementById('premiumPRB-error').textContent = 'กรุณากรอกเบี้ยประกัน พรบ.';
        isValid = false;
    }
    
    if ((insuranceType === 'สมัครใจ' || insuranceType === 'พรบ+สมัครใจ') && premiumVOL <= 0) {
        document.getElementById('premiumVOL-error').textContent = 'กรุณากรอกเบี้ยประกันภาคสมัครใจ';
        isValid = false;
    }
    
    // Validate PRB date range
    const startPRB = document.getElementById('startPRB').value;
    const endPRB = document.getElementById('endPRB').value;
    if (!validateDateRange(startPRB, endPRB, 'endPRB')) {
        isValid = false;
    }
    
    // Validate VOL date range
    const startVOL = document.getElementById('startVOL').value;
    const endVOL = document.getElementById('endVOL').value;
    if (!validateDateRange(startVOL, endVOL, 'endVOL')) {
        isValid = false;
    }
    
    return isValid;
}