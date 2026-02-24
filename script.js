document.getElementById("payrollForm").addEventListener("submit", function(event) {
    event.preventDefault(); // Prevent page refresh
    calculatePayroll();
});

function calculatePayroll() {

    let basicSalary = parseFloat(document.getElementById("basicSalary").value);

    if (isNaN(basicSalary) || basicSalary <= 0) {
        alert("Please enter a valid salary");
        return;
    }

    // Allowances
    let medical = 0.20 * basicSalary;
    let transport = 0.15 * basicSalary;
    let feeding = 0.12 * basicSalary;
    let house = 0.25 * basicSalary;

    // Gross Salary
    let gross = basicSalary + medical + transport + feeding + house;

    // Deductions
    let nra = 0.30 * gross;
    let nassit = 0.15 * gross;

    // Net Salary
    let net = gross - (nra + nassit);

    // Display Results
    document.getElementById("medical").innerText = medical.toFixed(2);
    document.getElementById("transport").innerText = transport.toFixed(2);
    document.getElementById("feeding").innerText = feeding.toFixed(2);
    document.getElementById("house").innerText = house.toFixed(2);
    document.getElementById("gross").innerText = gross.toFixed(2);
    document.getElementById("nra").innerText = nra.toFixed(2);
    document.getElementById("nassit").innerText = nassit.toFixed(2);
    document.getElementById("net").innerText = net.toFixed(2);
} 