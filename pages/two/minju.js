// 页面交互与默认图表初始化（公共逻辑见 js/common/page-common.js）
initTabbedChartPage({ defaultStructType: 'hemudu' });

// 民居建筑材料占比图表初始化函数
function initMaterialPieChart() {
    // 初始化ECharts实例
    const myChart = createChart('pieChart');
    if (!myChart) return;
    // 商周时期民居建筑材料占比数据
    let data = [
        { value: 40, name: '夯土' },
        { value: 30, name: '木材（松木/榆木）' },
        { value: 20, name: '茅草' },
        { value: 5, name: '陶瓦（周代少量）' },
        { value: 3, name: '细沙/陶片' },
        { value: 2, name: '其他（竹篾/芦苇）' }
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
                name: '结构形式占比',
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
                // 商周民居结构形式占比
                data: [
                    { value: 45, name: '商代（殷墟）' },
                    { value: 55, name: '周代（周原）' }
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

    // 商代/周代 数据配置
    const hemuduBarData = {
        title: '商代（殷墟）民居结构参数',
        xAxis: ['夯土墙厚度(cm)', '木柱高度(m)', '无柱础占比(%)', '院落面积(㎡)'],
        yAxis: [30, 2.5, 100, 20] // 平均数据
    };
    const banpoBarData = {
        title: '周代（周原）民居结构参数',
        xAxis: ['夯土墙厚度(cm)', '木柱高度(m)', '有柱础占比(%)', '院落面积(㎡)'],
        yAxis: [40, 3.0, 75, 35] // 平均数据
    };
    const hemuduPieData = [
        { value: 55, name: '夯土' },
        { value: 35, name: '木材' },
        { value: 8, name: '茅草' },
        { value: 2, name: '其他' }
    ];
    const banpoPieData = [
        { value: 50, name: '夯土' },
        { value: 38, name: '木材' },
        { value: 9, name: '茅草' },
        { value: 2, name: '陶瓦' },
        { value: 1, name: '其他' }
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
            text: type === 'hemudu' ? '商代（殷墟）结构组成' : '周代（周原）结构组成',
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
            text: '商周时期民居功能占比',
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
                // 商周民居功能数据
                data: [
                    { value: 40, name: '家族聚居（居住/起居）' },
                    { value: 18, name: '日常生产（纺织/制陶/农耕）' },
                    { value: 15, name: '储物（粮食/农具）' },
                    { value: 12, name: '院落活动（晾晒/儿童活动）' },
                    { value: 8, name: '祭祀祖先/家族礼仪' },
                    { value: 5, name: '接待宾客' },
                    { value: 2, name: '其他' }
                ]
            }
        ]
    };
    // 渲染图表
    myChart.setOption(option);
}
