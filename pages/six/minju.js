// 页面交互与默认图表初始化（公共逻辑见 js/common/page-common.js）
initTabbedChartPage({ defaultStructType: 'hemudu' });

// 民居建筑材料占比图表初始化函数
function initMaterialPieChart() {
    // 初始化ECharts实例
    const myChart = createChart('pieChart');
    if (!myChart) return;
    // 原始时代民居建筑材料占比数据
    let data = [
        { value: 40.75, name: '土（夯土、土坯、泥）' },
        { value: 36.75, name: '木材' },
        { value: 7.75, name: '草（草顶、草筋）' },
        { value: 9.75, name: '瓦' },
        { value: 3.75, name: '砖' },
        { value: 1.25, name: '石' }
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

// 框架结构部分：初始化原始时期建筑类型占比图表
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
        tooltip: {
            trigger: 'item'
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
                // 模拟数据（可根据实际需求调整）
                data: [
                    { value: 65, name: '抬梁式' },
                    { value: 42, name: '穿斗式' }
                ]
            }
        ]
    };

    // 渲染图表
    myChart.setOption(option);
}

// 初始化框架结构图表
function initStructureCharts(type) {
    const barChart = createChart('structureBarChart');
    if (!barChart) return;
    const pieChart = createChart('structurePieChart');
    if (!pieChart) return;

    // 抬栏式/穿斗式 数据配置
    const hemuduBarData = {
        title: '抬栏式木架构民居结构参数',
        xAxis: ['斗拱 / 柱高', '举高 / 跨度', '梁高宽', '屋顶坡度(°)'],
        yAxis: [1/3, 1/3, 1.5, 49] // 平均数据
    };
    const banpoBarData = {
        title: '穿斗式木架构民居结构参数',
        xAxis:['斗拱 / 柱高', '举高 / 跨度', '梁高宽', '屋顶坡度(°)'],
        yAxis: [2/3, 3/4, 1.3, 39] // 平均数据
    };
    const hemuduPieData = [
        { value: 70, name: '木材' },
        { value: 12, name: '瓦件' },
        { value: 8, name: '砖' },
        { value: 10, name: '石材、灰泥' }
    ];
    const banpoPieData = [
        { value: 78, name: '木材' },
        { value: 9, name: '青瓦' },
        { value: 6, name: '砖' },
        { value: 7, name: '其他' }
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
            text: type === 'hemudu' ? '抬栏式木架构结构组成' : '穿斗式木架构结构组成',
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

// 初始化功能板块扇形图（核心修改部分）
function initFunctionChart() {
    const myChart = createChart('functionChart');
    if (!myChart) return;
    // 配置项
    const option = {
        title: {
            text: '宋辽金元时期民居功能占比',
            left: 'center'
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
                avoidLabelOverlap: false,
                itemStyle: {
                    borderRadius: 10,
                    borderColor: '#fff',
                    borderWidth: 2
                },
                label: {
                    show: false,
                    position: 'center'
                },
                emphasis: {
                    label: {
                        show: true,
                        fontSize: 16,
                        fontWeight: 'bold'
                    }
                },
                labelLine: {
                    show: false
                },
                // 原始民居功能数据（贴合文本描述）
                data: [
                    { value: 35, name: '居住卧室（含寝室、暖阁、火炕空间）' },
                    { value: 22, name: '堂屋 / 正厅（会客、祭祀、家庭活动）' },
                    { value: 14, name: '厨房（含灶间、炊事区）' },
                    { value: 10, name: '仓储空间（粮、杂物、农具存放）' },
                    { value: 8, name: '圈舍与副业空间（畜栏、鸡舍、作坊）' },
                    { value: 6, name: '庭院 / 露天活动区' },
                    { value: 5, name: '辅助用房（门房、过道、厕所、浴室）' }
                ]
            }
        ]
    };
    // 渲染图表
    myChart.setOption(option);
}
