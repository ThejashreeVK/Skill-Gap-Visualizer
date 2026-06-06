function toggleTheme(){

    document.body.classList.toggle("light-mode");

}

const projects = {

    frontend: [
        "Portfolio Website",
        "Netflix Clone",
        "Weather App"
    ],

    backend: [
        "REST API System",
        "Hospital Management Backend",
        "Authentication System"
    ],

    fullstack: [
        "E-Commerce Website",
        "Job Portal",
        "Expense Tracker"
    ],

    aiml: [
        "Resume Screening System",
        "Disease Prediction App",
        "AI Chatbot"
    ],

    dataanalyst: [
        "Sales Dashboard",
        "Customer Analysis Dashboard",
        "Power BI Report"
    ]

};
const roleNames = {

    frontend: "Frontend Developer",

    backend: "Backend Developer",

    fullstack: "Full Stack Developer",

    aiml: "AI/ML Engineer",

    dataanalyst: "Data Analyst"

};
const roles = {

    frontend: [
        "html",
        "css",
        "javascript",
        "react",
        "git",
        "typescript"
    ],

    backend: [
        "nodejs",
        "express",
        "mongodb",
        "sql",
        "git",
        "api"
    ],

    fullstack: [
        "html",
        "css",
        "javascript",
        "react",
        "nodejs",
        "mongodb",
        "git"
    ],

    aiml: [
        "python",
        "numpy",
        "pandas",
        "machine learning",
        "tensorflow",
        "sql"
    ],

    dataanalyst: [
        "excel",
        "sql",
        "python",
        "power bi",
        "tableau",
        "statistics"
    ]

};

function analyzeSkills() {
    
    
    if(document.getElementById("skills").value.trim() === ""){
        alert("Please enter your skills");
        return;
    }

    let role = document.getElementById("role").value;
    if(role === ""){
        alert("Please select a role");
        return;
    }


    let skills = document.getElementById("skills").value
    .toLowerCase()
    .split(",")
    .map(skill => skill.trim());

    let requiredSkills = roles[role];
    if (!requiredSkills) {
        alert("Please select a valid role");
        return;
    }

    let matchedSkills = [];
    let missingSkills = [];

    for (let skill of requiredSkills) {

        if (skills.includes(skill)) {
            matchedSkills.push(skill);
        } else {
            missingSkills.push(skill);
        }

    }

    let score = Math.round(
        (matchedSkills.length / requiredSkills.length) * 100
    );
    let history = JSON.parse(
        localStorage.getItem("history")
    ) || [];
    history.push({
        role: roleNames[role],
        score: score
    });
    
    localStorage.setItem(
        "history",
        JSON.stringify(history)
    );
    let readinessMessage = "";

if(score <= 30){
    readinessMessage = "🌱 Beginner";
}
else if(score <= 60){
    readinessMessage = "📚 Learning Phase";
}
else if(score <= 80){
    readinessMessage = "🚀 Job Ready";
}
else{
    readinessMessage = "🏆 Industry Ready";
}

    document.getElementById("progress-bar").style.width =
        score + "%";

        let matchedHTML = "";
        let missingHTML = "";
        let roadmapHTML = "";
        let projectsHTML = "";
        let historyHTML = "";
        
        matchedSkills.forEach(skill => {
            matchedHTML += `
                <span class="skill-badge have">${skill}</span>
            `;
        });
        
        missingSkills.forEach(skill => {
            missingHTML += `
                <span class="skill-badge missing">${skill}</span>
            `;
        });
        missingSkills.forEach((skill,index) => {

            roadmapHTML += `
                <div class="roadmap-step">
                    Step ${index + 1} → Learn ${skill}
                </div>
            `;
        
        });
        projects[role].forEach(project => {

            projectsHTML += `
                <div class="project-card">
                    ${project}
                </div>
            `;
        
        });
        history.forEach(item => {

            historyHTML += `
                <div class="history-item">
                    ${item.role} - ${item.score}%
                </div>
            `;
        
        });
        document.getElementById("history").innerHTML =
    historyHTML;
        
        document.getElementById("result").innerHTML = `
<h2>Readiness Score: ${score}%</h2>

<h3>${readinessMessage}</h3>

    <h3>🟢 Skills You Have</h3>
    ${matchedHTML}

    <h3 style="margin-top:20px;">🔴 Missing Skills</h3>
    ${missingHTML}

    <h3 style="margin-top:25px;">
        📚 Learning Roadmap
    </h3>

    ${roadmapHTML}
    <h3 style="margin-top:25px;">
    💡 Recommended Projects
</h3>

${projectsHTML}
`;
}
function clearHistory(){

    localStorage.removeItem("history");

    document.getElementById("history").innerHTML = "";

}