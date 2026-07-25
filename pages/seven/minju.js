// 页面交互与默认图表初始化（公共逻辑见 js/common/page-common.js）
initTabbedChartPage({ defaultStructType: 'hemudu' });

// 民居建筑材料占比图表初始化函数
function initMaterialPieChart() {
    // 初始化ECharts实例
    const myChart = createChart('pieChart');
    if (!myChart) return;
    // 明清时期民居建筑材料占比数据
    let data = [
        { value: 40, name: '土体 / 夯土 / 土坯' },
        { value: 30, name: '木材（构架、楼板、门窗）' },
        { value: 16, name: '砖瓦（青砖、青瓦）' },
        { value: 8, name: '灰浆（石灰、砂、粘结料）' },
        { value: 5, name: '石材（台基、柱础、墙角）' },
        { value: 1, name: '铁件、辅料、竹材等' }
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
                    { value: 35, name: '抬梁式木架构' },
                    { value: 65, name: '穿斗式木架构' }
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

    //  数据配置
    const hemuduBarData = {
        title: '抬梁式木架构民居结构参数',
        xAxis: ['柱网间距', '木材消耗', '室内空间', '屋顶坡度'],
        yAxis: [50, 40, 50, 20] // 平均数据
    };
    const banpoBarData = {
        title: '穿斗式木架构民居结构参数',
        xAxis: ['柱网间距', '木材消耗', '室内空间', '屋顶坡度'],
        yAxis: [20, 20, 25, 45] // 平均数据
    };
    const hemuduPieData = [
        { value: 38, name: '木材（大梁、粗柱、檩椽）' },
        { value: 35, name: '砖瓦（厚砖墙、屋面）' },
        { value: 18, name: '夯土 / 土坯' },
        { value: 3, name: '灰浆辅料' },
        { value: 6, name: '石材（台基、柱础）' }
    ];
    const banpoPieData = [
        { value: 52, name: '木材（密柱、穿枋、檩条）' },
        { value: 22, name: '砖瓦（薄墙、山墙、屋面）' },
        { value: 12, name: '竹材 / 板材 / 围护' },
        { value: 5, name: '灰浆辅料' },
        { value: 9, name: '石材（基础、天井）' }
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
            text: type === 'hemudu' ? '抬梁式木架构民居组成' : '穿斗式木架构民居组成',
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
            text: '明清时期民居功能占比',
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
                // 明清民居功能数据（贴合文本描述）
                data: [
                    { value: 55, name: '居住起居（堂屋、卧房、厢房）' },
                    { value: 20, name: '交通过渡（天井、巷道、廊檐、过道）' },
                    { value: 12, name: '辅助生活（厨房、柴房、杂屋）' },
                    { value: 8, name: '仓储畜养（粮仓、库房、畜圈）' },
                    { value: 5, name: '礼仪祭祀（祖堂、香火位）' },

                ]
            }
        ]
    };
    // 渲染图表
    myChart.setOption(option);
}
