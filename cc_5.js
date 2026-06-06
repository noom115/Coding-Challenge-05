// Employee Array

const employees = [
    {
        name: "Ali",
        hourlyRate: 20,
        hoursWorked: 38
    },
    {
        name: "Sara",
        hourlyRate: 25,
        hoursWorked: 45
    },
    {
        name: "Ahmed",
        hourlyRate: 18,
        hoursWorked: 50
    },
    {
        name: "Fatima",
        hourlyRate: 22,
        hoursWorked: 40
    }
];

// Calculate Base Pay

function calculateBasePay(rate, hours) {

    const regularHours = Math.min(hours, 40);

    return regularHours * rate;
}

// Calculate Overtime Pay

function calculateOvertimePay(rate, hours) {

    if (hours > 40) {

        const overtimeHours = hours - 40;

        return overtimeHours * rate * 1.5;
    }

    return 0;
}

// Calculate Taxes

function calculateTaxes(grossPay) {

    return grossPay * 0.15;
}

// Process Payroll

function processPayroll(employee) {

    const basePay =
        calculateBasePay(
            employee.hourlyRate,
            employee.hoursWorked
        );

    const overtimePay =
        calculateOvertimePay(
            employee.hourlyRate,
            employee.hoursWorked
        );

    const grossPay =
        basePay + overtimePay;

    const taxes =
        calculateTaxes(grossPay);

    const netPay =
        grossPay - taxes;

    return {
        name: employee.name,
        basePay: basePay,
        overtimePay: overtimePay,
        grossPay: grossPay,
        netPay: netPay
    };
}

// Process All Employees

for (const employee of employees) {

    const payroll =
        processPayroll(employee);

    console.log(payroll);
}