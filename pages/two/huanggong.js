// 页面交互与默认图表初始化（公共逻辑见 js/common/page-common.js）
initTabbedChartPage({ defaultStructType: 'hemudu' });

// 皇宫雏形建筑材料占比图表初始化函数
function initMaterialPieChart() {
    // 初始化ECharts实例
    const myChart = createChart('pieChart');
    if (!myChart) return;
    // 商周皇宫建筑材料占比数据
    let data = [
        { value: 40, name: '版筑夯土' },
        { value: 25, name: '珍贵木材（柏木/楠木）' },
        { value: 15, name: '陶瓦（青瓦）' },
        { value: 10, name: '青石/汉白玉' },
        { value: 6, name: '铜质构件（柱础）' },
        { value: 4, name: '其他（矿物颜料/细泥）' }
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
                name: '商周皇宫建筑材料占比',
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

// 框架结构部分：初始化商周皇宫建筑类型占比图表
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
                name: '商周皇宫建筑类型占比',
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
                // 殷墟 vs 丰镐 占比数据
                data: [
                    { value: 47, name: '殷墟宫殿宗庙区（商代）' },
                    { value: 53, name: '丰镐宫殿（周代）' }
                ]
            }
        ]
    };

    // 渲染图表
    myChart.setOption(option);
}

// 初始化框架结构图表（殷墟/丰镐）
function initStructureCharts(type) {
    // 1. 柱状图：结构参数对比
    const barDom = document.getElementById('structureBarChart');
    const pieDom = document.getElementById('structurePieChart');
    if (!barDom || !pieDom) return;

    const barChart = createChart('structureBarChart');
    const pieChart = createChart('structurePieChart');
    if (!barChart || !pieChart) return;

    // 殷墟/丰镐 数据配置
    const hemuduBarData = { // 殷墟（商代）
        title: '殷墟宫殿宗庙区结构参数',
        xAxis: ['夯土基座高度(m)', '木柱直径(cm)', '面阔间数', '进深间数'],
        yAxis: [3.5, 45, 7, 3] // 平均数据
    };
    const banpoBarData = { // 丰镐（周代）
        title: '丰镐宫殿结构参数',
        xAxis: ['夯土基座高度(m)', '木柱直径(cm)', '斗拱复杂度(%)', '总面积(km²)'],
        yAxis: [4.2, 50, 75, 0.7] // 平均数据
    };
    const hemuduPieData = [ // 殷墟结构组成
        { value: 45, name: '版筑夯土' },
        { value: 30, name: '珍贵木材' },
        { value: 10, name: '陶瓦' },
        { value: 10, name: '青石' },
        { value: 5, name: '铜质柱础' }
    ];
    const banpoPieData = [ // 丰镐结构组成
        { value: 42, name: '版筑夯土' },
        { value: 28, name: '珍贵木材' },
        { value: 15, name: '陶瓦（含吻兽）' },
        { value: 10, name: '青石/汉白玉' },
        { value: 5, name: '其他（园林构件）' }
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
            text: type === 'hemudu' ? '殷墟结构组成' : '丰镐结构组成',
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
            text: '商周皇宫功能占比',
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
                    { value: 30, name: '政务祭祀（登基/大典/祭祀）' },
                    { value: 25, name: '王室居住' },
                    { value: 15, name: '仓储军事（库房/兵器库）' },
                    { value: 12, name: '礼仪展示/文化传承' },
                    { value: 10, name: '皇家休闲（园林）' },
                    { value: 8, name: '服务保障（卫兵/膳房）' }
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
