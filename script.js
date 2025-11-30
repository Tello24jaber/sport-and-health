// Data for the bar chart
const chartData = [
    { label: '', value: 3, colorClass: 'bar-1' },
    { label: '', value: 2, colorClass: 'bar-2' },
    { label: '', value: 3, colorClass: 'bar-3' }
];

// Maximum value for scaling
const maxValue = Math.max(...chartData.map(item => item.value));

// Create the bar chart
function createBarChart() {
    const chartContainer = document.getElementById('barChart');
    
    // Clear any existing content
    chartContainer.innerHTML = '';
    
    // Create bars for each data point
    chartData.forEach((item, index) => {
        // Create wrapper for bar and label
        const barWrapper = document.createElement('div');
        barWrapper.className = 'bar-wrapper';
        
        // Create the bar
        const bar = document.createElement('div');
        bar.className = `bar ${item.colorClass}`;
        
        // Calculate bar height (max height = 220px)
        const maxHeight = 220;
        const barHeight = (item.value / maxValue) * maxHeight;
        bar.style.height = barHeight + 'px';
        
        // Create value display
        const valueDisplay = document.createElement('span');
        valueDisplay.className = 'bar-value';
        valueDisplay.textContent = item.value;
        bar.appendChild(valueDisplay);
        
        // Create label
        const label = document.createElement('span');
        label.className = 'bar-label';
        label.textContent = item.label;
        
        // Append elements
        barWrapper.appendChild(bar);
        barWrapper.appendChild(label);
        chartContainer.appendChild(barWrapper);
    });
    
    // Update legend
    updateLegend();
}

// Update chart legend with colors
function updateLegend() {
    const legendContainer = document.querySelector('.chart-legend');
    legendContainer.innerHTML = '';
    
    const legendData = [
        { label: 'يمارس يومياً', color: 'linear-gradient(180deg, #1b5e20, #43a047)' },
        { label: 'يمارس ٣-٤ مرات أسبوعياً', color: 'linear-gradient(180deg, #0277bd, #03a9f4)' },
        { label: 'يمارس من حين لآخر', color: 'linear-gradient(180deg, #e65100, #ff9800)' }
    ];
    
    legendData.forEach(item => {
        const legendItem = document.createElement('span');
        legendItem.className = 'legend-item';
        
        const colorBox = document.createElement('span');
        colorBox.className = 'legend-color';
        colorBox.style.background = item.color;
        
        legendItem.appendChild(colorBox);
        legendItem.appendChild(document.createTextNode(item.label));
        legendContainer.appendChild(legendItem);
    });
}

// Initialize chart when DOM is loaded
document.addEventListener('DOMContentLoaded', createBarChart);
