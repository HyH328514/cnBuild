// 页面交互与默认图表初始化（公共逻辑见 js/common/page-common.js）
initTabbedChartPage({ defaultStructType: 'hemudu' });

// 民居建筑材料占比图表初始化函数
function initMaterialPieChart() {
    // 初始化ECharts实例
    const myChart = createChart('pieChart');
    if (!myChart) return;
    // 明清时期桥梁建筑材料占比数据
    let data = [
        { value: 70, name: '石材（拱券、桥墩、桥面、栏板、台基）' },
        { value: 18, name: '木材（梁架、廊屋、桥面、栏杆、桩基础）' },
        { value: 8, name: '灰浆（白灰、黄土、砂、糯米浆、桐油、麻刀）' },
        { value: 3, name: '金属（铁锭 / 铁榫、铁钉、铜件、铁链）' },
        { value: 1, name: '其他（砖、瓦、卵石、竹、麻、颜料）' },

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
                    { value: 25, name: '北方桥梁' },
                    { value: 75, name: '南方桥梁' }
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

    // 河姆渡/半坡 数据配置
    const hemuduBarData = {
        title: '北方桥梁结构参数',
        xAxis: ['桥墩厚度', '框架刚度', '桥身结构复杂程度', '官式化程度'],
        yAxis: [50, 45, 20, 45] // 平均数据
    };
    const banpoBarData = {
        title: '南方桥梁结构参数',
        xAxis: ['桥墩厚度', '框架刚度', '桥身结构复杂程度', '民间化程度'],
        yAxis: [30, 30, 50, 45] // 平均数据
    };
    const hemuduPieData = [
        { value: 85, name: '石材（青石 / 粗石砌体）' },
        { value: 10, name: '灰土 / 糯米灰浆垫层' },
        { value: 3, name: '铁件（铁锭、拉杆）' },
        { value: 2, name: '木材（少量辅助、脚手架、临时结构）' }
    ];
    const banpoPieData = [
        { value: 55, name: '石材（花岗岩、条石）' },
        { value: 30, name: '木材（木拱、廊架、穿斗、屋面）' },
        { value: 10, name: '灰浆、砖瓦（桥面、墙体、廊屋）' },
        { value: 5, name: '铁件、榫销拉结' }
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
            text: type === 'hemudu' ? '北方桥梁结构组成' : '南方桥梁结构组成',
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
            text: '明清时期桥梁建筑功能占比',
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
                    { value: 68, name: '民生交通（人行、车马、农耕、集镇日常通行）' },
                    { value: 15, name: '水利防洪（导流、束水、分水、闸桥合一）' },
                    { value: 9, name: '商贸运输（码头接驳、商旅集散、货运通道）' },
                    { value: 5, name: '礼制景观（官桥、牌坊桥、风水桥、园林桥）' },
                    { value: 3, name: '军事安防（关隘桥、守城通道、限敌过水）' },

                ]
            }
        ]
    };
    // 渲染图表
    myChart.setOption(option);
}
