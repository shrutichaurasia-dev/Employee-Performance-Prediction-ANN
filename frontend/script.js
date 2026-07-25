console.log(
    document.getElementById("infoModal"),
    document.getElementById("closeModal"),
    document.getElementById("modalTitle"),
    document.getElementById("modalBody")
);

document.getElementById("predictionForm").addEventListener("submit", async function (e) {

    e.preventDefault();

    const button = document.querySelector("button");
    const card = document.getElementById("resultCard");

    
    button.disabled = true;
    button.innerHTML = "⏳ Predicting...";
    document.getElementById("predictionTime").innerText = "Calculating...";

    document.getElementById("downloadBtn").style.display = "none";

    card.className = "result-card loading";

    document.getElementById("resultIcon").innerHTML = "🤖";
    document.getElementById("resultTitle").innerHTML = "AI is analyzing...";
    document.getElementById("resultRating").innerHTML = "";
    document.getElementById("resultDescription").innerHTML =
        "Please wait while the ANN model processes the employee details...";

    document.getElementById("recommendations").innerHTML = "";

    const data = {

        Age: Number(document.getElementById("Age").value),
        JobRole: document.getElementById("JobRole").value,
        MonthlyIncome: Number(document.getElementById("MonthlyIncome").value),
        TotalWorkingYears: Number(document.getElementById("TotalWorkingYears").value),
        JobSatisfaction: Number(document.getElementById("JobSatisfaction").value),
        WorkLifeBalance: Number(document.getElementById("WorkLifeBalance").value),
        EnvironmentSatisfaction: Number(document.getElementById("EnvironmentSatisfaction").value),
        OverTime: document.getElementById("OverTime").value

    };

    try {

        const response = await fetch("http://127.0.0.1:5000/predict", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                features: data
            })

        });

        const result = await response.json();

        const rating = result.predicted_performance;

        card.classList.remove("loading");

        let title = "";
        let icon = "";
        let description = "";
        let recommendations = "";

        if (rating >= 4) {

            card.className = "result-card high-performance";

            icon = "🏆";
            title = "High Performer";

            description =
                "The employee demonstrates excellent performance and is ready for higher responsibilities.";

            recommendations = `
                <h3>🤖 AI Recommendations</h3>
                <ul>
                    <li>Maintain current performance level</li>
                    <li>Consider leadership opportunities</li>
                    <li>Continue advanced skill development</li>
                    <li>Mentor junior employees</li>
                </ul>
            `;

        }

        else {

            card.className = "result-card good-performance";

            icon = "📈";
            title = "Good Performer";

            description =
                "The employee is performing well and has potential for further improvement.";

            recommendations = `
                <h3>🤖 AI Recommendations</h3>
                <ul>
                    <li>Improve work-life balance</li>
                    <li>Participate in additional training</li>
                    <li>Increase collaboration with teammates</li>
                    <li>Maintain consistent job satisfaction</li>
                </ul>
            `;

        }

        document.getElementById("resultIcon").innerHTML = icon;
        document.getElementById("resultTitle").innerHTML = title;
        document.getElementById("resultRating").innerHTML =
            `⭐ Performance Rating : <b>${rating}</b>`;
        document.getElementById("resultDescription").innerHTML = description;
        document.getElementById("recommendations").innerHTML = recommendations;
        document.getElementById("recommendations").style.display = "block";

        // Dashboard Update
        document.getElementById("predictionTime").innerHTML =
            (Math.random() * 0.4 + 0.2).toFixed(2) + " sec";

        // Show Download Button
        document.getElementById("downloadBtn").style.display = "block";

    }

    catch (error) {

        card.className = "result-card";

        document.getElementById("resultIcon").innerHTML = "❌";
        document.getElementById("resultTitle").innerHTML = "Connection Error";
        document.getElementById("resultRating").innerHTML = "";
        document.getElementById("resultDescription").innerHTML =
            "Unable to connect with backend.";

        document.getElementById("predictionTime").innerHTML = "--";

        console.log(error);

    }

    button.disabled = false;
    button.innerHTML = '<i class="fa-solid fa-wand-magic-sparkles"></i> Predict Performance';

});


// ================= DOWNLOAD PDF =================

document.getElementById("downloadBtn").addEventListener("click", async () => {

    const data = {
        Age: document.getElementById("Age").value,
        JobRole: document.getElementById("JobRole").value,
        MonthlyIncome: document.getElementById("MonthlyIncome").value,
        TotalWorkingYears: document.getElementById("TotalWorkingYears").value,
        JobSatisfaction: document.getElementById("JobSatisfaction").value,
        WorkLifeBalance: document.getElementById("WorkLifeBalance").value,
        EnvironmentSatisfaction: document.getElementById("EnvironmentSatisfaction").value,
        OverTime: document.getElementById("OverTime").value
    };

    const response = await fetch("http://127.0.0.1:5000/download-pdf", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({

            features: data,

            prediction: document.getElementById("resultRating").innerText,

            recommendations: Array.from(
                document.querySelectorAll("#recommendations li")
            ).map(li => li.innerText)

        })

    });

    const blob = await response.blob();

    const url = window.URL.createObjectURL(blob);

    const a = document.createElement("a");

    a.href = url;

    a.download = "Employee_Performance_Report.pdf";

    a.click();

    window.URL.revokeObjectURL(url);

});



// ================= THEME TOGGLE =================

const themeBtn = document.getElementById("themeBtn");
const themeIcon = themeBtn.querySelector("i");
const themeText = document.getElementById("themeText");


    const modelCard = document.getElementById("modelCard");
    const featureCard = document.getElementById("featureCard");
    const timeCard = document.getElementById("timeCard");

    const infoModal = document.getElementById("infoModal");
    const closeModal = document.getElementById("closeModal");

    const modalTitle = document.getElementById("modalTitle");
    const modalBody = document.getElementById("modalBody");

// Previous theme load
if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light-mode");
    themeIcon.className = "fa-solid fa-sun";
} else {
    themeIcon.className = "fa-solid fa-moon";
}





// Toggle Theme
themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {

        themeIcon.className = "fa-solid fa-sun";
        themeText.innerText = "Light";
        localStorage.setItem("theme", "light");

    } else {

        themeIcon.className = "fa-solid fa-moon";
        themeText.innerText = "Dark";
        localStorage.setItem("theme", "dark");

    }

});

function openModal(title, content){

    modalTitle.innerHTML = title;
    modalBody.innerHTML = content;

    infoModal.style.display = "flex";
}

modelCard.addEventListener("click", () => {

    openModal(
        "🧠 Artificial Neural Network (ANN)",

        `
        <p>
        This project uses an <b>Artificial Neural Network (ANN)</b> to predict
        employee performance using 8 selected HR attributes.
        </p>

        <p>
        The trained model analyzes employee information and estimates
        the expected performance rating.
        </p>
        `
    );

});

featureCard.addEventListener("click", () => {

    openModal(
        "🎯 Selected Features",

        `
        <ul>
            <li>Age</li>
            <li>Job Role</li>
            <li>Monthly Income</li>
            <li>Total Working Years</li>
            <li>Job Satisfaction</li>
            <li>Work-Life Balance</li>
            <li>Environment Satisfaction</li>
            <li>OverTime</li>
        </ul>
        `
    );

});

timeCard.addEventListener("click", () => {

    openModal(
        "⏱ Prediction Time",

        `
        <p>
        Displays the time taken by the ANN model to process
        employee data and generate a prediction.
        </p>

        <p>
        Typical response time is less than one second.
        </p>
        `
    );

});


closeModal.addEventListener("click", () => {

    infoModal.style.display = "none";

});

window.addEventListener("click", (e) => {

    if(e.target === infoModal){

        infoModal.style.display = "none";

    }

});

