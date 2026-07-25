// 页面交互与默认图表初始化（公共逻辑见 js/common/page-common.js）
initTabbedChartPage({ defaultStructType: 'hemudu' });

// 民居建筑材料占比图表初始化函数
function initMaterialPieChart() {
    // 初始化ECharts实例
    const myChart = createChart('pieChart');
    if (!myChart) return;
    // 明清时期官府建筑材料占比数据
    let data = [
        { value: 38, name: '木材（梁柱、斗拱、檩椽、门窗、装修）' },
        { value: 32, name: '砖瓦（青砖、城砖、琉璃瓦、脊饰）' },
        { value: 15, name: '石材（台基、须弥座、柱础、栏杆、阶条石、御道）' },
        { value: 12, name: '灰浆（石灰、黄土、砂、糯米浆、桐油、麻刀）' },
        { value: 2, name: '金属（铜铁构件、金箔、铁钉、铜活）' },
        { value: 1, name: '其他（颜料、麻、竹、油饰、琉璃胎料）' }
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
                    { value: 100, name: '抬梁式木架构' },
                    { value: 0, name: '穿斗式木架构' }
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
        title: '抬梁式木架构结构参数',
        xAxis: ['柱距(m)', '柱密度', '跨度', '刚度'],
        yAxis: [4.5, 15, 60, 60] // 平均数据
    };
    const banpoBarData = {
        title: '穿斗式木架构结构参数',
       xAxis: ['柱距(m)', '柱密度', '跨度', '刚度'],
        yAxis: [1.5, 45, 30, 40] // 平均数据
    };
    const hemuduPieData = [
        { value: 38, name: '木材（大料梁柱）' },
        { value: 35, name: '砖瓦厚墙' },
        { value: 18, name: '夯土 / 土坯' },
        { value: 6, name: '石材（台基）' },
        { value: 3, name: '灰浆辅料' }
    ];
    const banpoPieData = [
        { value: 52, name: '木材（密柱穿枋）' },
        { value: 22, name: '砖瓦薄墙' },
        { value: 12, name: '竹木围护板材' },
        { value: 9, name: '石材基础天井' },
        { value: 5, name: '灰浆辅料' }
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
            text: type === 'hemudu' ? '抬梁式木架构结构组成' : '穿斗式木架构结构组成',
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
            text: '明清时期官府功能占比',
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
                // 明清官府功能数据（贴合文本描述）
                data: [
                    { value: 45, name: '政务办公（大堂、二堂、科房、吏舍）' },
                    { value: 15, name: '礼制祭祀（仪门、文庙、土地祠、申明亭）' },
                    { value: 20, name: '居住休憩（内宅、眷属住房、书房、花园）' },
                    { value: 12, name: '羁押仓储（监狱、库房、粮廒、军械房）' },
                    { value: 8, name: '交通附属（甬道、廊庑、门庭、厨房杂房）' },

                ]
            }
        ]
    };
    // 渲染图表
    myChart.setOption(option);
}
