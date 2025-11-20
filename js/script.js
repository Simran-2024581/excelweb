// Global variable for Excel result
let result;

// Wait until the DOM is ready
document.addEventListener("DOMContentLoaded", function () {

    // ======== Home Page: userForm() handling ========
    const submitBtn = document.getElementById("submitBtn");
    if (submitBtn) {
        submitBtn.addEventListener("click", userForm);
    }

    // ======== Excel Page: myExcelFuns() handling ========
    const calculateBtn = document.getElementById("calculateBtn");
    if (calculateBtn) {
        calculateBtn.addEventListener("click", myExcelFuns);
    }

    // ======== Theme switcher for both pages ========
    const lightBtn = document.getElementById("lightThemeBtn");
    const darkBtn = document.getElementById("darkThemeBtn");

    if (lightBtn && darkBtn) {
        lightBtn.addEventListener("click", function () {
            setTheme("light");
        });

        darkBtn.addEventListener("click", function () {
            setTheme("dark");
        });
    }
});

// =======================
//  userForm() – index.html
// =======================
function userForm() {
    // Get form values
    const firstName = document.getElementById("firstName")?.value.trim();
    const lastName = document.getElementById("lastName")?.value.trim();
    const email = document.getElementById("email")?.value.trim();
    const address = document.getElementById("address")?.value.trim();
    const city = document.getElementById("city")?.value.trim();
    const province = document.getElementById("province")?.value.trim();

    // Simple validation – you can extend if you like
    if (!firstName || !lastName || !email) {
        alert("Please enter at least your first name, last name, and email.");
        return false;
    }

    // Get membership type
    const membershipRadio = document.querySelector('input[name="membership"]:checked');
    let membership = "";
    if (membershipRadio) {
        membership = membershipRadio.value; // Premium / Standard / Basic
    }

    const fullName = firstName + " " + lastName;

    // Prepare HTML output
    const outputDiv = document.getElementById("output");
    if (outputDiv) {
        outputDiv.innerHTML = `
            <p><strong>Full Name:</strong> ${fullName}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Address:</strong> ${address || "N/A"}, ${city || ""} ${province || ""}</p>
            <p><strong>Membership:</strong> ${membership}</p>
        `;
    }

    // Prevent page reload if the form had a submit button
    return false;
}

// =========================
//  myExcelFuns() – excel.html
// =========================
function myExcelFuns() {
    const numbersInput = document.getElementById("numbers");
    const outputDiv = document.getElementById("output");

    if (!numbersInput || !outputDiv) {
        return;
    }

    let numberStr = numbersInput.value;

    // a) Check for empty input
    if (!numberStr || numberStr.trim() === "") {
        alert("Please enter some numbers separated by spaces.");
        numbersInput.focus();
        return false;
    }

    // c) Remove extra spaces at the start and end
    numberStr = numberStr.trim();

    // d) Convert string to array, using space as delimiter
    let numberArr = numberStr.split(" ");

    // e) Create new array with only numeric values (no empty strings)
    let finalNumericArray = [];

    for (let i = 0; i < numberArr.length; i++) {
        let item = numberArr[i].trim();

        // Ignore extra spaces
        if (item !== "" && !isNaN(item)) {
            finalNumericArray.push(Number(item));
        }
    }

    if (finalNumericArray.length === 0) {
        alert("No valid numbers were found. Please check your input.");
        return false;
    }

    // f + g) Determine which radio is checked and do the calculation
    // Declare result once – as required
    result = 0;

    if (document.getElementById("sum").checked) {
        // AutoSum: total of all numbers
        result = finalNumericArray.reduce((total, n) => total + n, 0);
    } else if (document.getElementById("avg").checked) {
        // Average = total / count
        let total = finalNumericArray.reduce((total, n) => total + n, 0);
        result = total / finalNumericArray.length;
    } else if (document.getElementById("max").checked) {
        // Maximum value
        result = Math.max(...finalNumericArray);
    } else {
        // Min radio or default: Minimum value
        result = Math.min(...finalNumericArray);
    }

    // i) Print the result into the HTML element
    outputDiv.innerHTML = `<strong>Result:</strong> ${result}`;

    return false; // in case the button is type="submit"
}

// =========================
//  Theme helper
// =========================
function setTheme(mode) {
    const body = document.body;

    if (mode === "dark") {
        body.classList.add("dark-theme");
        body.classList.remove("light-theme");
    } else {
        body.classList.add("light-theme");
        body.classList.remove("dark-theme");
    }
}
