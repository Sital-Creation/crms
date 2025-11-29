function validateSalary() {
    let salary = document.getElementById("salary").value.trim();
    if (!/^\d+$/.test(salary)) {
        alert("Salary must be a valid number.");
        document.getElementById("salary").value = "";
        document.getElementById("salary").focus();
    }
}

function validateOpenings() {
    let openings = document.getElementsByName("noofopenings")[0].value.trim();
    if (!/^\d+$/.test(openings) || parseInt(openings) <= 0) {
        alert("Number of openings must be a positive integer.");
        document.getElementsByName("noofopenings")[0].value = "";
        document.getElementsByName("noofopenings")[0].focus();
    }
}

function validateDateFormat(inputField) {
    let datePattern = /^\d{2}-\d{2}-\d{4}$/;
    if (!datePattern.test(inputField.value.trim())) {
        alert("Please enter a valid date in dd-mm-yyyy format.");
        inputField.value = "";
        inputField.focus();
    }
}

function compareDates() {
    let applyDate = document.getElementById("applydate").value.trim();
    let lastDate = document.getElementById("lastdate").value.trim();
    
    if (applyDate && lastDate) {
        let applyDateParts = applyDate.split("-").reverse().join("-");
        let lastDateParts = lastDate.split("-").reverse().join("-");
        
        let applyDateObj = new Date(applyDateParts);
        let lastDateObj = new Date(lastDateParts);
        
        if (applyDateObj > lastDateObj) {
            alert("Last date cannot be earlier than the apply date.");
            document.getElementById("lastdate").value = "";
            document.getElementById("lastdate").focus();
        }
    }
}
