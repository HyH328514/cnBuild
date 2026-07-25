// 页面交互与默认图表初始化（公共逻辑见 js/common/page-common.js）
initTabbedChartPage({ defaultStructType: 'hemudu' });

// 皇宫雏形建筑材料占比图表初始化函数
function initMaterialPieChart() {
    // 初始化ECharts实例
    const myChart = createChart('pieChart');
    if (!myChart) return;
    // 良渚+红山皇宫雏形建筑材料占比数据
    let data = [
        { value: 35, name: '优质木材（柏木/楠木/圆木）' },
        { value: 28, name: '黄土/夯土' },
        { value: 20, name: '石块（柱础/祭祀台/地面）' },
        { value: 10, name: '茅草/树皮' },
        { value: 5, name: '陶片/细沙' },
        { value: 2, name: '其他（矿物颜料/藤条）' }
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
                name: '皇宫雏形建筑材料占比',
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

// 框架结构部分：初始化新石器时代皇宫雏形建筑类型占比图表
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
                name: '皇宫雏形建筑类型占比',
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
                // 良渚 vs 红山 占比数据
                data: [
                    { value: 55, name: '良渚（首领居所+祭祀中心）' },
                    { value: 45, name: '红山（祭祀性大房子）' }
                ]
            }
        ]
    };

    // 渲染图表
    myChart.setOption(option);
}

// 初始化框架结构图表（良渚/红山）
function initStructureCharts(type) {
    // 1. 柱状图：结构参数对比
    const barDom = document.getElementById('structureBarChart');
    const pieDom = document.getElementById('structurePieChart');
    if (!barDom || !pieDom) return;

    const barChart = createChart('structureBarChart');
    const pieChart = createChart('structurePieChart');
    if (!barChart || !pieChart) return;

    // 良渚/红山 数据配置
    const hemuduBarData = { // 良渚
        title: '良渚首领居所+祭祀中心结构参数',
        xAxis: ['夯土基座高度(m)', '木柱直径(cm)', '榫卯连接占比(%)', '屋脊高度(m)'],
        yAxis: [1.5, 35, 85, 3.2] // 平均数据
    };
    const banpoBarData = { // 红山
        title: '红山祭祀性大房子结构参数',
        xAxis: ['木柱密度(根/㎡)', '夯土墙厚度(m)', '祭祀台面积(㎡)', '地穴深度(m)'],
        yAxis: [0.8, 1.2, 45, 0.8] // 平均数据
    };
    const hemuduPieData = [ // 良渚结构组成
        { value: 40, name: '优质木材' },
        { value: 25, name: '石块' },
        { value: 20, name: '夯土' },
        { value: 10, name: '茅草/树皮' },
        { value: 5, name: '其他（颜料）' }
    ];
    const banpoPieData = [ // 红山结构组成
        { value: 38, name: '粗壮圆木' },
        { value: 35, name: '夯土/黄土' },
        { value: 15, name: '石块' },
        { value: 8, name: '茅草' },
        { value: 4, name: '其他（陶片/细沙）' }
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
            text: type === 'hemudu' ? '良渚结构组成' : '红山结构组成',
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

// 初始化功能板块扇形图
function initFunctionChart() {
    const myChart = createChart('functionChart');
    if (!myChart) return;
    // 配置项
    const option = {
        title: {
            text: '原始时期皇宫雏形功能占比',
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
                    { value: 35, name: '祭祀（天地/祖先/神灵）' },
                    { value: 25, name: '首领居住' },
                    { value: 20, name: '部落管理（议事/接待）' },
                    { value: 10, name: '珍贵物资储存' },
                    { value: 6, name: '侍从起居' },
                    { value: 4, name: '权力展示' }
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
