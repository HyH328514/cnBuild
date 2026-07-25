// 各朝代详情页公共逻辑：tab 交互、返回首页、ECharts 实例创建

// 回到首页
function goHome() {
    window.location.href = '../../index.html';
}

// 创建自适应窗口大小的 ECharts 实例；ECharts 未加载或容器不存在时返回 null
function createChart(containerId) {
    if (typeof echarts === 'undefined') {
        return null;
    }
    const chartDom = document.getElementById(containerId);
    if (!chartDom) {
        return null;
    }
    const chart = echarts.init(chartDom);
    window.addEventListener('resize', function() {
        chart.resize();
    });
    return chart;
}

// 创建实例并渲染配置项，返回实例（容器不可用时返回 null）
function renderChart(containerId, option) {
    const chart = createChart(containerId);
    if (chart) {
        chart.setOption(option);
    }
    return chart;
}

// 调用页面自身定义的图表初始化函数（未定义时忽略）
function callPageChart(name, arg) {
    const fn = window[name];
    if (typeof fn === 'function') {
        fn(arg);
    }
}

// 绑定详情页的外层 tab 与框架结构切换交互，并在页面加载后初始化默认图表
// options.defaultStructType：框架结构 tab 默认展示的结构类型
function initTabbedChartPage(options) {
    const defaultStructType = (options && options.defaultStructType) || 'hemudu';

    // 外层tab栏切换逻辑
    document.querySelectorAll('.tab-item').forEach(item => {
        item.addEventListener('click', function() {
            document.querySelectorAll('.tab-item').forEach(tab => tab.classList.remove('active'));
            this.classList.add('active');
            const tabId = this.dataset.tab;
            document.querySelectorAll('.content-item').forEach(content => content.classList.remove('active'));
            document.getElementById(tabId).classList.add('active');

            if (tabId === 'function') {
                callPageChart('initFunctionChart');
            }
            if (tabId === 'structure') {
                callPageChart('initStructureOverviewChart');
                callPageChart('initStructureCharts', defaultStructType);
            }
            if (tabId === 'material') {
                callPageChart('initMaterialPieChart');
            }
        });
    });

    // 框架结构：内部tab栏按钮交互
    document.querySelectorAll('.struct-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.struct-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            const structType = this.dataset.type;
            document.querySelectorAll('.detail-item').forEach(item => item.classList.remove('active'));
            const detail = document.getElementById(`${structType}-detail`);
            if (detail) {
                detail.classList.add('active');
            }
            callPageChart('initStructureCharts', structType);
        });
    });

    // 页面加载完成后初始化默认图表（建筑材料占比饼图）
    window.addEventListener('load', function() {
        callPageChart('initMaterialPieChart');
    });
}
