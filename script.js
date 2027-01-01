
async function analyze() {
    const name = document.getElementById("name").value.trim();
    const skills = document.getElementById("skills").value.trim();
    const result = document.getElementById("result");

    if (!name || !skills) {
        result.innerHTML = "<p>Please enter your name and skills.</p>";
        return;
    }

    result.innerHTML = "<p>Analyzing your skills...</p>";

    try {
        const response = await fetch("/analyze", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name, skills })
        });

        const data = await response.json();

        if (!response.ok) {
            result.innerHTML = `<p>${data.error}</p>`;
            return;
        }

        const bestMatch = data.recommendations[0];
        const totalCareers = data.recommendations.length;
const highestMatch = Math.max(...data.recommendations.map(item => item.match));
const totalSkills = new Set(
    skills.split(",").map(s => s.trim().toLowerCase()).filter(Boolean)
).size;

        result.innerHTML = `
            <h2>Hello ${data.name}!</h2>

            <div class="summary-card">
                <h2>Skill Match Summary</h2>
                <p><b>Skills Entered:</b> ${skills.split(",").filter(s => s.trim()).length}</p>
                <p><b>Best Career Match:</b> ${bestMatch.career}</p>
                <p><b>Match Percentage:</b> ${bestMatch.match}%</p>
            </div>

            <div class="stats-container">

    <div class="stat-card">
        <h3>${totalCareers}</h3>
        <p>Careers Analyzed</p>
    </div>

    <div class="stat-card">
        <h3>${highestMatch}%</h3>
        <p>Highest Match</p>
    </div>

    <div class="stat-card">
        <h3>${totalSkills}</h3>
        <p>Skills Entered</p>
    </div>

</div>

<h3>Top Career Recommendations</h3>

            ${data.recommendations.map(item => `
                <div class="career-card">
                    <h3>${item.career}</h3>
                    <h2>${item.match}% Match</h2>

                    <div class="progress">
                        <div class="progress-fill" style="width: ${item.match}%"></div>
                    </div>

                    <p><b>Matched Skills:</b> ${item.matched.join(", ") || "None"}</p>
                    <p><b>Missing Skills:</b> ${item.missing.join(", ") || "None"}</p>
                    <p><b>Learning Roadmap:</b> ${item.roadmap.join(" → ") || "All skills covered!"}</p>
                </div>
            `).join("")}
        `;
    } catch (error) {
        result.innerHTML = "<p>Unable to connect to the server.</p>";
    }
}

function downloadReport() {
    const result = document.getElementById("result");

    if (!result.innerHTML.trim()) {
        alert("Please analyze your skills first!");
        return;
    }

    const report = window.open("", "_blank");

    if (!report) {
        alert("Please allow pop-ups to download the report.");
        return;
    }

    report.document.write(`
        <html>
        <head>
            <title>Career Analysis Report</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    padding: 35px;
                    color: #1e1b4b;
                }

                h1 {
                    text-align: center;
                    color: #3730a3;
                }

                .summary-card, .career-card {
                    background: #f8faff;
                    border: 1px solid #dbe2ff;
                    border-radius: 12px;
                    padding: 20px;
                    margin: 20px 0;
                    page-break-inside: avoid;
                }

                h2 {
                    color: #312e81;
                }

                h3 {
                    color: #3730a3;
                }

                p {
                    line-height: 1.7;
                }
            </style>
        </head>
        <body>
            <h1>AI Career & Skill Gap Analyzer</h1>
            <h2>Career Analysis Report</h2>
            ${result.innerHTML}
            <script>
                window.onload = function() {
                    window.print();
                };
            <\/script>
        </body>
        </html>
    `);

    report.document.close();
}

function clearSkills() {
    document.getElementById("skills").value = "";
}

function resetForm() {
    document.getElementById("name").value = "";
    document.getElementById("skills").value = "";
    document.getElementById("result").innerHTML = "";
}

function loadSample() {
    document.getElementById("name").value = "Demo User";
    document.getElementById("skills").value =
        "Python, Machine Learning, SQL, HTML, CSS, JavaScript";
}
