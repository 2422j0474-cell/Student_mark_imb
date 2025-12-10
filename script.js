

<script>
    // All images hover effect
    const charts = document.querySelectorAll("img");

    charts.forEach(chart => {
        chart.addEventListener("mouseover", () => {
            chart.style.transform = "scale(1.05)";
            chart.style.transition = "transform 0.3s";
        });

        chart.addEventListener("mouseout", () => {
            chart.style.transform = "scale(1)";
        });
    });
</script>