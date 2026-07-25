// 页面交互与默认图表初始化（公共逻辑见 js/common/page-common.js）
initTabbedChartPage({ defaultStructType: 'hemudu' });

// 官府雏形建筑材料占比图表初始化函数
function initMaterialPieChart() {
    // 初始化ECharts实例
    const myChart = createChart('pieChart');
    if (!myChart) return;
    // 新石器时代官府雏形建筑材料占比数据
    let data = [
        { value: 48, name: '木材（松木/柏木/圆木）' },
        { value: 35, name: '黄土（分层夯实）' },
        { value: 10, name: '茅草/芦苇/树皮' },
        { value: 4, name: '石块/陶片' },
        { value: 2, name: '竹篾/藤条' },
        { value: 1, name: '其他' }
    ];

    // 图表配置项
    let option = {
        tooltip: {
            trigger: 'item',
            formatter: '{a} <br/>{b}: {c}% ({d}%)'
        },
        legend: {
            orient: 'horizontal', // 横向排列（适配页面宽度）
            bottom: 10, // 放在图表底部
            textStyle: { fontSize: 12 }
        },
        padding: [10, 10, 20, 10],
        series: [
            {
                name: '建筑材料占比',
                type: 'pie',
                radius: ['40%', '70%'], // 圆环效果
                center: ['50%', '40%'], // 图表居中
                data: data,
                label: {
                    show: true,
                    formatter: '{b}: {c}%'
                },
                emphasis: {
                    itemStyle: {
                        shadowBlur: 10,
                        shadowOffsetX: 0,
                        shadowColor: 'rgba(0, 0, 0, 0.5)'
                    }
                },
                color: [
                    '#893448', '#84a98c', '#987284', 
                    '#577590', '#f28482', '#f9c74f'
                ]
            }
        ]
    };

    // 渲染图表
    myChart.setOption(option);

}

// 框架结构部分：初始化新石器时代官府雏形建筑类型占比图表
function initStructureOverviewChart() {
    const myChart = createChart('structureOverviewPieChart');
    if (!myChart) return;
    // 配置项
    const option = {
        tooltip: {
            trigger: 'item',
            formatter: '{a} <br/>{b}: {c} ({d}%)'
        },
        legend: {
            orient: 'vertical',
            bottom: 0,
            left: '30%',
            textStyle: {
                fontSize: 12
            }
        },
        series: [
            {
                name: '建筑类型占比',
                type: 'pie',
                avoidLabelOverlap: false,
                radius: ['35%', '80%'],
                itemStyle: {
                    borderRadius: 8,
                    borderColor: '#fff',
                    borderWidth: 2
                },
                label: {
                    show: true,
                    position: 'inside',
                    fontSize: 11,
                    formatter: '{d}%'
                },
                emphasis: {
                    label: {
                        show: true,
                        fontSize: 14,
                        fontWeight: 'bold'
                    }
                },
                // 新石器时代官府雏形类型占比
                data: [
                    { value: 55, name: '半坡部落管理中心' },
                    { value: 45, name: '良渚部落议事房' }
                ]
            }
        ]
    };

    // 渲染图表
    myChart.setOption(option);
}

// 初始化框架结构图表（半坡/良渚）
function initStructureCharts(type) {
    // 1. 柱状图：结构参数对比
    const barChart = createChart('structureBarChart');
    if (!barChart) return;
    // 2. 饼图：结构组成占比
    const pieChart = createChart('structurePieChart');
    if (!pieChart) return;

    // 半坡/良渚 数据配置
    const hemuduBarData = { // 半坡部落管理中心
        title: '半坡部落管理中心结构参数',
        xAxis: ['夯土基座厚度(m)', '木柱直径(cm)', '室内空间面积(㎡)', '门窗数量(个)'],
        yAxis: [0.8, 35, 60, 4] // 平均数据
    };
    const banpoBarData = { // 良渚部落议事房
        title: '良渚部落议事房结构参数',
        xAxis: ['木柱高度(m)', '柱础直径(cm)', '屋顶坡度(°)', '围栏长度(m)'],
        yAxis: [2.5, 40, 50, 15] // 平均数据
    };
    const hemuduPieData = [ // 半坡结构组成
        { value: 55, name: '黄土' },
        { value: 30, name: '木材' },
        { value: 10, name: '茅草' },
        { value: 3, name: '陶片' },
        { value: 2, name: '其他' }
    ];
    const banpoPieData = [ // 良渚结构组成
        { value: 65, name: '木材' },
        { value: 15, name: '石块' },
        { value: 10, name: '茅草/树皮' },
        { value: 5, name: '黄土' },
        { value: 5, name: '藤条/竹篾' }
    ];

    // 柱状图配置
    const barOption = {
        title: {
            text: type === 'hemudu' ? hemuduBarData.title : banpoBarData.title,
            left: 'center'
        },
        tooltip: {
            trigger: 'axis',
            axisPointer: { type: 'shadow' }
        },
        grid: {
            left: '3%',
            right: '4%',
            bottom: '3%',
            containLabel: true
        },
        xAxis: [{
            type: 'category',
            data: type === 'hemudu' ? hemuduBarData.xAxis : banpoBarData.xAxis
        }],
        yAxis: [{ type: 'value' }],
        series: [{
            name: '参数值',
            type: 'bar',
            data: type === 'hemudu' ? hemuduBarData.yAxis : banpoBarData.yAxis,
            itemStyle: {
                color: type === 'hemudu' ? '#67C23A' : '#E6A23C'
            }
        }]
    };

    // 饼图配置
    const pieOption = {
        title: {
            text: type === 'hemudu' ? '半坡部落管理中心结构组成' : '良渚部落议事房结构组成',
            left: 'right'
        },
        tooltip: { trigger: 'item' },
        legend: {
            orient: 'vertical',
            left: 'left'
        },
        series: [{
            name: '材料占比',
            type: 'pie',
            radius: ['40%', '70%'],
            data: type === 'hemudu' ? hemuduPieData : banpoPieData,
            itemStyle: {
                borderRadius: 10,
                borderColor: '#fff',
                borderWidth: 2
            }
        }]
    };

    // 渲染图表
    barChart.setOption(barOption);
    pieChart.setOption(pieOption);

}

// 初始化功能板块扇形图（官府雏形功能占比）
function initFunctionChart() {
    // 初始化ECharts实例
    const myChart = createChart('functionChart');
    if (!myChart) return;
    // 配置项
    const option = {
        title: {
            text: '新石器时代官府雏形功能占比',
            left: 'right'
        },
        tooltip: {
            trigger: 'item'
        },
        legend: {
            orient: 'vertical',
            left: 'left'
        },
        series: [
            {
                name: '功能占比',
                type: 'pie',
                radius: ['40%', '70%'],
                data: [
                    { value: 40, name: '部落议事' },
                    { value: 25, name: '纠纷调解' },
                    { value: 15, name: '物资分配' },
                    { value: 10, name: '小型祭祀' },
                    { value: 8, name: '接待使者' },
                    { value: 2, name: '其他' }
                ],
                label: {
                    show: true,
                    formatter: '{b}: {c}%'
                },
                color: [
                    '#893448', '#84a98c', '#987284', 
                    '#577590', '#f28482', '#f9c74f'
                ]
            }
        ]
    };
    // 渲染图表
    myChart.setOption(option);
}
