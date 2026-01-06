// --- Real-time Dashboard Simulator ---
function updateDashboard() {
    const nitrogen = document.getElementById('n-val');
    const moisture = document.getElementById('m-val');
    const status = document.getElementById('status-msg');

    if (nitrogen && moisture) {
        // Generate random realistic values
        const nValue = (Math.random() * (50 - 30) + 30).toFixed(1);
        const mValue = (Math.random() * (25 - 15) + 15).toFixed(1);

        nitrogen.innerText = nValue + "%";
        moisture.innerText = mValue + "%";
        
        // Dynamic status updates
        if (mValue < 17) {
            status.innerText = "⚠️ Low Moisture: Irrigation Suggested";
            status.style.color = "#d9534f";
        } else {
            status.innerText = "✅ Field Conditions: Optimal";
            status.style.color = "#2d5a27";
        }
    }
}

// Update every 3 seconds
setInterval(updateDashboard, 3000);

// --- ML Fertilizer Logic (Simulated) ---
function getRecommendation() {
    const n = document.getElementById('input-n').value;
    const p = document.getElementById('input-p').value;
    const k = document.getElementById('input-k').value;
    const resultBox = document.getElementById('ml-result');

    if (n && p && k) {
        let recommendation = "";
        
        // Simple logic mimicking the Random Forest output
        if (n < 40) recommendation = "Recommendation: Apply 20kg/acre Urea (High Nitrogen)";
        else if (p < 20) recommendation = "Recommendation: Apply 15kg/acre DAP (High Phosphorus)";
        else recommendation = "Recommendation: Soil Nutrients are Balanced. No Action Needed.";

        resultBox.innerHTML = `<div class='card' style='background:#eef7ee; border:2px solid #2d5a27;'>
                                <strong>AI Result:</strong><br>${recommendation}</div>`;
    } else {
        alert("Please fill in all nutrient fields.");
    }
}