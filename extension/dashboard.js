function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}m ${secs}s`;
}

fetch('http://localhost:5000/api/report/weekly')
  .then(res => res.json())
  .then(data => {
    // Prepare containers
    const productiveDiv = document.getElementById('productive');
    const unproductiveDiv = document.getElementById('unproductive');
    const neutralDiv = document.getElementById('neutral');

    //  Define total counters
    let productiveTime = 0;
    let unproductiveTime = 0;
    let neutralTime = 0;

    // Pie chart data
    const pieLabels = [];
    const pieData = [];
    const pieColors = [];

    data.forEach(item => {
      const div = document.createElement('div');
      div.style.marginBottom = '6px';
      div.textContent = `${item.domain}: ${formatTime(item.totalTime)}`;

      // Append to the right column and add to chart
      if (item.category === 'productive') {
        productiveDiv.appendChild(div);
        productiveTime += item.totalTime;
        pieLabels.push(item.domain);
        pieData.push(item.totalTime);
        pieColors.push('rgba(0, 200, 0, 0.6)');
      } else if (item.category === 'unproductive') {
        unproductiveDiv.appendChild(div);
        unproductiveTime += item.totalTime;
        pieLabels.push(item.domain);
        pieData.push(item.totalTime);
        pieColors.push('rgba(200, 0, 0, 0.6)');
      } else {
        neutralDiv.appendChild(div);
        neutralTime += item.totalTime;
      }
    });
//  Create pie chart by category (not domain)
    const ctx = document.getElementById('pieChart').getContext('2d');
    new Chart(ctx, {
      type: 'pie',
      data: {
        labels: ['Productive', 'Unproductive', 'Neutral'],
        datasets: [{
          data: [productiveTime, unproductiveTime, neutralTime],
          backgroundColor: ['#4CAF50', '#F44336', '#9E9E9E'],
        }]
      },
      options: {
        plugins: {
          legend: {
            position: 'bottom'
          }
        }
      }
    });
  })
  .catch(err => {
    console.error(err);
    alert('Failed to load report');
  });
