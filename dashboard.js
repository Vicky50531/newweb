// 模擬家電狀態
const applianceStatus = {
    ac: false,
    light: true,
    tv: false,
    fridge: true
};

// 模擬用電量數據
const electricityUsage = {
    weekly: [120, 150, 180, 200, 170, 190, 210],
    monthly: [300, 320, 310, 400, 380, 420, 390, 410, 430, 450, 470, 490]
};

// 更新家電狀態
function updateApplianceStatus() {
    document.getElementById('ac-status').textContent = applianceStatus.ac ? '開啟' : '關閉';
    document.getElementById('light-status').textContent = applianceStatus.light ? '開啟' : '關閉';
    document.getElementById('tv-status').textContent = applianceStatus.tv ? '開啟' : '關閉';
    document.getElementById('fridge-status').textContent = applianceStatus.fridge ? '開啟' : '關閉';
}

// 初始化 Highcharts
function renderChart(data, title) {
    Highcharts.chart('usage-chart', {
        chart: {
            type: 'line',
            backgroundColor: '#1e1e1e'
        },
        title: {
            text: title,
            style: { color: '#ffffff' }
        },
        xAxis: {
            categories: data.length === 7 ? ['週一', '週二', '週三', '週四', '週五', '週六', '週日'] : ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
            labels: { style: { color: '#ffffff' } }
        },
        yAxis: {
            title: {
                text: '用電量 (kWh)',
                style: { color: '#ffffff' }
            },
            labels: { style: { color: '#ffffff' } }
        },
        series: [{
            name: '用電量',
            data: data,
            color: '#00bcd4'
        }]
    });
}

// 切換用電量顯示
function setupToggleButtons() {
    document.getElementById('weekly-usage').addEventListener('click', () => {
        renderChart(electricityUsage.weekly, '本週用電量');
    });

    document.getElementById('monthly-usage').addEventListener('click', () => {
        renderChart(electricityUsage.monthly, '本月用電量');
    });
}

// 初始化
function initDashboard() {
    updateApplianceStatus();
    renderChart(electricityUsage.weekly, '本週用電量');
    setupToggleButtons();
}

// 等待 DOM 加載完成後初始化
document.addEventListener('DOMContentLoaded', initDashboard);