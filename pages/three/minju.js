// 页面交互与默认图表初始化（公共逻辑见 js/common/page-common.js）
initTabbedChartPage({ defaultStructType: 'hemudu' });

// 民居建筑材料占比图表初始化函数
function initMaterialPieChart() {
    // 初始化ECharts实例
    const myChart = createChart('pieChart');
    if (!myChart) return;
    // 秦汉关中四合院民居建筑材料占比数据
    let data = [
        { value: 45, name: '木材（松木/榆木/槐木）' },
        { value: 30, name: '夯土' },
        { value: 10, name: '青瓦（含瓦当）' },
        { value: 8, name: '青砖（贵族民居）' },
        { value: 5, name: '楠木（贵族立柱）' },
        { value: 2, name: '其他（竹篾/麻纸）' }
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

// 框架结构部分：初始化秦汉四合院结构类型占比图表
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
                // 秦汉四合院结构形式占比
                data: [
                    { value: 75, name: '普通民居（一进院）' },
                    { value: 25, name: '贵族民居（二/三进院）' }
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

    // 普通/贵族 四合院数据配置
    const hemuduBarData = {
        title: '普通民居（一进院）结构参数',
        xAxis: ['抬梁层数', '夯土墙厚度(cm)', '院落面积(㎡)', '抗震等级'],
        yAxis: [2, 35, 80, 7] // 平均数据
    };
    const banpoBarData = {
        title: '贵族民居（二/三进院）结构参数',
        xAxis: ['抬梁层数', '夯土墙厚度(cm)', '院落面积(㎡)', '抗震等级'],
        yAxis: [4, 50, 200, 8] // 平均数据
    };
    const hemuduPieData = [
        { value: 45, name: '木材' },
        { value: 40, name: '夯土' },
        { value: 10, name: '青瓦' },
        { value: 5, name: '其他' }
    ];
    const banpoPieData = [
        { value: 48, name: '木材（含楠木）' },
        { value: 25, name: '夯土' },
        { value: 15, name: '青砖' },
        { value: 10, name: '青瓦（含瓦当）' },
        { value: 2, name: '其他' }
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
            text: type === 'hemudu' ? '普通民居（一进院）结构组成' : '贵族民居（二/三进院）结构组成',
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
            text: '秦汉关中四合院民居功能占比',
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
                // 秦汉四合院功能数据
                data: [
                    { value: 45, name: '家族居住（正房/厢房）' },
                    { value: 18, name: '庭院活动（休闲/祭祀/晾晒）' },
                    { value: 15, name: '日常生产（作坊/纺织/酿酒）' },
                    { value: 10, name: '储物（倒座房/库房）' },
                    { value: 7, name: '接待宾客（偏院/倒座房）' },
                    { value: 5, name: '其他（厨房/仆人住所）' }
                ]
            }
        ]
    };
    // 渲染图表
    myChart.setOption(option);
}
