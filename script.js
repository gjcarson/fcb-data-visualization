console.log("hello world");

const dateElement = document.getElementById('date');

if (dateElement) {
    let currentDate = new Date();
    dateElement.innerHTML = currentDate.toLocaleDateString('en-us', {
        year: "numeric",
        month: "long",
        day: "numeric"
    });
}

const url = 'https://twitter-trends5.p.rapidapi.com/twitter/request.php';
const options = {
    method: 'POST',
    headers: {
        'x-rapidapi-key': '1c6d30a7famsh3e43f831fa2423cp1bcd6ajsn565d9225016f',
        'x-rapidapi-host': 'twitter-trends5.p.rapidapi.com',
        'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: new URLSearchParams({ woeid: "23424934" })
};

fetch(url, options)
    .then(res => res.json())
    .then(result => {
        console.log("Full result:", result);

        // Convert trends to array
        let trendsArray = result.trends ? Object.values(result.trends) : [];
        let myPostArray = trendsArray.slice(0, 10);
        let topics = myPostArray.map(topic => topic.name);
        let volumes = myPostArray.map(topic => topic.volume || 0);

        if (topics.length === 0 || volumes.length === 0) {
            document.getElementById('trendError').innerText = "No trend data available for chart.";
            console.warn("No trend data available for chart.");
            return;
        } else {
            document.getElementById('trendError').innerText = "";
        }

        const backgroundColors = [
            'rgba(255, 99, 132, 0.2)',
            'rgba(255, 159, 64, 0.2)',
            'rgba(255, 205, 86, 0.2)',
            'rgba(75, 192, 192, 0.2)',
            'rgba(54, 162, 235, 0.2)',
            'rgba(153, 102, 255, 0.2)',
            'rgba(201, 203, 207, 0.2)',
            'rgba(0, 200, 83, 0.2)',
            'rgba(244, 67, 54, 0.2)',
            'rgba(33, 150, 243, 0.2)'
        ];
        const borderColors = [
            'rgb(255, 99, 132)',
            'rgb(255, 159, 64)',
            'rgb(255, 205, 86)',
            'rgb(75, 192, 192)',
            'rgb(54, 162, 235)',
            'rgb(153, 102, 255)',
            'rgb(201, 203, 207)',
            'rgb(0, 200, 83)',
            'rgb(244, 67, 54)',
            'rgb(33, 150, 243)'
        ];

        const myChartEl = document.getElementById('myChart');
        if (myChartEl) {
            new Chart(myChartEl, {
                type: 'bar',
                data: {
                    labels: topics,
                    datasets: [{
                        label: '# of tweets/xeets',
                        data: volumes,
                        borderWidth: 2,
                        backgroundColor: backgroundColors.slice(0, topics.length),
                        borderColor: borderColors.slice(0, topics.length)
                    }]
                },
                options: {
                    indexAxis: 'y',
                    scales: {
                        x: { beginAtZero: true }
                    }
                }
            });
        }
    })
    .catch(err => {
        document.getElementById('trendError').innerText = "Error fetching data.";
        console.error("Error fetching data:", err);
    });