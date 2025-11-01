// Store activities
let activities = [];

// BMI Calculation
function calculateBMI() {
  const weight = parseFloat(document.getElementById('weight').value);
  const height = parseFloat(document.getElementById('height').value) / 100; // convert to meters
  const result = document.getElementById('bmi-result');

  if (!weight || !height) {
    result.textContent = "⚠️ Please enter valid weight and height.";
    return;
  }

  const bmi = (weight / (height * height)).toFixed(2);
  let status = "";

  if (bmi < 18.5) status = "Underweight 😔";
  else if (bmi < 24.9) status = "Normal 😊";
  else if (bmi < 29.9) status = "Overweight 😐";
  else status = "Obese 😢";

  result.textContent = `Your BMI is ${bmi} (${status})`;
}

// Add new activity
function addActivity() {
  const date = document.getElementById('date').value;
  const activity = document.getElementById('activity').value;
  const duration = document.getElementById('duration').value;
  const calories = document.getElementById('calories').value;

  if (!date || !activity || !duration || !calories) {
    alert("Please fill all fields!");
    return;
  }

  const newActivity = { date, activity, duration: +duration, calories: +calories };
  activities.push(newActivity);

  updateTable();
  updateChart();
  clearInputs();
}

// Update activity table
function updateTable() {
  const tbody = document.querySelector("#activityTable tbody");
  tbody.innerHTML = "";

  activities.forEach(act => {
    const row = `<tr>
      <td>${act.date}</td>
      <td>${act.activity}</td>
      <td>${act.duration}</td>
      <td>${act.calories}</td>
    </tr>`;
    tbody.innerHTML += row;
  });
}

// Clear inputs after adding
function clearInputs() {
  document.getElementById('date').value = "";
  document.getElementById('activity').value = "";
  document.getElementById('duration').value = "";
  document.getElementById('calories').value = "";
}

// Chart.js - Calories Burned Progress
let chart;
function updateChart() {
  const ctx = document.getElementById('progressChart').getContext('2d');
  const labels = activities.map(a => a.date);
  const data = activities.map(a => a.calories);

  if (chart) chart.destroy();

  chart = new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [{
        label: 'Calories Burned',
        data,
        borderColor: '#1e90ff',
        borderWidth: 2,
        fill: false,
        tension: 0.2,
        pointBackgroundColor: '#1e90ff'
      }]
    },
    options: {
      scales: {
        y: { beginAtZero: true }
      }
    }
  });
}
