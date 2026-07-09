// LOGIN PAGE
function loginUser(event) {

    event.preventDefault();

    let username =
        document.getElementById("username").value;

    let password =
        document.getElementById("password").value;

    if(username === "admin" &&
       password === "admin123") {

        alert("Login Successful");

        window.location.href = "home.html";

    } else {

        alert("Invalid Username or Password");
    }
}


// HOME PAGE
function openMembership() {
    window.location.href = "membership.html";
}

function openMemberPage() {
    window.location.href = "member.html";
}


// MEMBERSHIP PAGE
function selectPlan(planName) {

    localStorage.setItem(
        "selectedPlan",
        planName
    );

    alert(planName + " Plan Selected");

    window.location.href = "member.html";
}


// MEMBER PAGE
function saveMember(event) {

    event.preventDefault();

    let name =
        document.getElementById("name").value;

    let age =
        document.getElementById("age").value;

    let phone =
        document.getElementById("phone").value;

    let plan =
        document.getElementById("plan").value;

    let member = {
        name: name,
        age: age,
        phone: phone,
        plan: plan
    };

    localStorage.setItem(
        "member",
        JSON.stringify(member)
    );

    alert("Member Added Successfully");
}


// LOGOUT
function logout() {

    localStorage.clear();

    alert("Logged Out");

    window.location.href = "login.html";
}

// NAVIGATION
function back() {
    window.location.href = "home.html";
}

// Pre-fill selected plan on page load
document.addEventListener("DOMContentLoaded", () => {
    const planDropdown = document.getElementById("plan");
    if (planDropdown) {
        const selectedPlan = localStorage.getItem("selectedPlan");
        if (selectedPlan) {
            planDropdown.value = selectedPlan;
        }
    }
});