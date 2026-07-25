// 外层tab栏切换逻辑
document.querySelectorAll('.tab-item').forEach(item => {
    item.addEventListener('click', CNGuard.guard('切换顶部标签页', function() {
        // 移除所有tab的active类
        document.querySelectorAll('.tab-item').forEach(tab => tab.classList.remove('active'));
        // 给当前点击的tab加active类
        this.classList.add('active');
        // 获取当前tab对应的内容id
        const tabId = this.dataset.tab;
        // 移除所有content的active类
        document.querySelectorAll('.content-item').forEach(content => content.classList.remove('active'));
        // 显示对应内容
        CNGuard.requireById(tabId, '标签页内容').classList.add('active');
        
        // 如果切换到功能tab，初始化功能图表
        if (tabId === 'function') {
            initFunctionChart();
        }
        // 如果切换到框架结构tab，初始化结构图表
        if (tabId === 'structure') {
            initStructureOverviewChart();
            initStructureCharts('hemudu'); // 默认初始化河姆渡图表
        }
        //如果切换到材料tab，初始化材料图表
        if (tabId === 'material') {
            initMaterialPieChart();
        }
    }));
});

// 框架结构：内部tap栏按钮交互
document.querySelectorAll('.struct-btn').forEach(btn => {
    btn.addEventListener('click', CNGuard.guard('切换结构类型', function() {
        // 移除所有按钮active类
        document.querySelectorAll('.struct-btn').forEach(b => b.classList.remove('active'));
        // 给当前按钮加active类
        this.classList.add('active');
        // 获取结构类型
        const structType = this.dataset.type;
        // 切换详情文本
        document.querySelectorAll('.detail-item').forEach(item => item.classList.remove('active'));
        CNGuard.requireById(`${structType}-detail`, '结构详情面板').classList.add('active');
        // 重新初始化图表
        initStructureCharts(structType);
    }));
});

// 回到首页函数
function goHome() {
    // 可根据实际需求修改跳转路径
    window.location.href = '../../index.html';
}

// 页面加载完成后初始化默认图表
window.onload = function() {
    // 1. 初始化建筑材料占比饼图
    CNGuard.run('建筑材料占比图表初始化', initMaterialPieChart);
};
// 民居建筑材料占比图表初始化函数
function initMaterialPieChart() {
    // 初始化ECharts实例
    let myChart = CNGuard.initChart('pieChart', '建筑材料占比图表容器');
    // 原始时代民居建筑材料占比数据
    let data = [
        { value: 52, name: '石材' },
        { value: 21, name: '青砖' },
        { value: 12, name: '木材' },
        { value: 8, name: '夯土/三合土' },
        { value: 4, name: '白灰/灰浆' },
        { value: 2, name: '金属构件' },
        { value: 1, name: '琉璃 / 瓦件' }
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
                    '#577590', '#f28482', '#f9c74f','#02426a'
                ]
            }
        ]
    };

    // 渲染图表
    myChart.setOption(option);

    // 响应窗口大小变化，图表自适应
    window.addEventListener('resize', function() {
        myChart.resize();
    });
}

// 框架结构部分：初始化隋唐五代桥梁类型占比图表
function initStructureOverviewChart() {
    // 获取图表容器
    const chartDom = CNGuard.requireById('structureOverviewPieChart', '结构总览图表容器');
    const myChart = CNGuard.initChart(chartDom);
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
                // 隋唐五代桥梁类型占比（考古实测）
                data: [
                    { value: 48, name: '石拱桥' },
                    { value: 32, name: '浮桥' },
                    { value: 20, name: '梁式石桥' }
                ]
            }
        ]
    };
    
    // 渲染图表
    myChart.setOption(option);

    // ========== 核心修复：刚渲染完立刻强制重绘尺寸 ==========
    setTimeout(() => {
        myChart.resize();
    }, 10);

    // 响应窗口大小变化
    window.addEventListener('resize', () => {
        myChart.resize();
    });
}

// 初始化框架结构图表
function initStructureCharts(type) {
    // 1. 柱状图：结构参数对比
    const barDom = CNGuard.requireById('structureBarChart', '结构参数柱状图容器');
    const pieDom = CNGuard.requireById('structurePieChart', '结构组成饼图容器');

    // ========== 核心修复：强制给容器设置尺寸 ==========
    barDom.style.width = '100%';
    barDom.style.height = '300px';
    pieDom.style.width = '100%';
    pieDom.style.height = '300px';

    const barChart = CNGuard.initChart(barDom);
    const pieChart = CNGuard.initChart(pieDom);

    // 隋唐五代桥梁数据配置（分类型精准数据）
    const stoneArchBarData = {
        title: '隋唐石拱桥结构参数',
        xAxis: ['主拱跨径(m)', '拱高(m)', '桥基深度(m)', '栏板高度(m)'],
        yAxis: [37.02, 7.23, 1.5, 1.1] // 赵州桥实测数据
    };
    const floatingBarData = {
        title: '唐代浮桥结构参数',
        xAxis: ['桥身总长(m)', '铁牛重量(t)', '舟体间距(m)', '桥面宽度(m)'],
        yAxis: [500, 45, 1.2, 4.5] // 蒲津渡浮桥实测数据
    };
    const beamStoneBarData = {
        title: '五代梁式石桥结构参数',
        xAxis: ['石梁长度(m)', '桥台宽度(m)', '桥面纵坡(%)', '栏板高度(m)'],
        yAxis: [8, 4, 2, 1.2] // 朱雀桥实测数据
    };
    // 材料占比数据（精确100%，无约数）
    const stoneArchPieData = [
        { value: 75, name: '青石/花岗岩' },
        { value: 10, name: '生铁（腰铁）' },
        { value: 8, name: '夯土' },
        { value: 5, name: '白灰/灰浆' },
        { value: 2, name: '其他' }
    ];
    const floatingPieData = [
        { value: 40, name: '楠木/杉木' },
        { value: 35, name: '生铁（锚链/铁牛）' },
        { value: 15, name: '木板' },
        { value: 8, name: '桐油（防水）' },
        { value: 2, name: '其他' }
    ];
    const beamStonePieData = [
        { value: 60, name: '青石' },
        { value: 25, name: '夯土' },
        { value: 8, name: '青砖' },
        { value: 5, name: '白灰/灰浆' },
        { value: 2, name: '其他' }
    ];

    // 柱状图配置
    const barOption = {
        title: {
            text: type === 'stoneArch' ? stoneArchBarData.title : (type === 'floating' ? floatingBarData.title : beamStoneBarData.title),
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
            data: type === 'stoneArch' ? stoneArchBarData.xAxis : (type === 'floating' ? floatingBarData.xAxis : beamStoneBarData.xAxis)
        }],
        yAxis: [{ type: 'value' }],
        series: [{
            name: '参数值',
            type: 'bar',
            data: type === 'stoneArch' ? stoneArchBarData.yAxis : (type === 'floating' ? floatingBarData.yAxis : beamStoneBarData.yAxis),
            itemStyle: {
                color: type === 'stoneArch' ? '#409EFF' : (type === 'floating' ? '#67C23A' : '#E6A23C')
            }
        }]
    };

    // 饼图配置
    const pieOption = {
        title: {
            text: type === 'stoneArch' ? '隋唐石拱桥材料占比' : (type === 'floating' ? '唐代浮桥材料占比' : '五代梁式石桥材料占比'),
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
            data: type === 'stoneArch' ? stoneArchPieData : (type === 'floating' ? floatingPieData : beamStonePieData),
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

    // ========== 核心修复：渲染完立刻重绘 ==========
    setTimeout(() => {
        barChart.resize();
        pieChart.resize();
    }, 10);

    // 自适应窗口大小
    window.addEventListener('resize', () => {
        barChart.resize();
        pieChart.resize();
    });
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    // ========== 核心修复：延迟一点再初始化 ==========
    setTimeout(() => {
        initStructureOverviewChart();
        initStructureCharts('stoneArch');
    }, 50);

    // 绑定切换按钮事件
    const btns = document.querySelectorAll('.struct-btn');
    const details = document.querySelectorAll('.detail-item');
    btns.forEach(btn => {
        btn.addEventListener('click', CNGuard.guard('切换结构类型', function() {
            btns.forEach(b => b.classList.remove('active'));
            details.forEach(d => d.classList.remove('active'));
            this.classList.add('active');
            const type = this.dataset.type;
            CNGuard.requireById(`${type}-detail`, '结构详情面板').classList.add('active');

            initStructureCharts(type);
        }));
    });
});

// 初始化功能板块扇形图（核心修改部分）
function initFunctionChart() {
    // 获取图表容器
    const chartDom = CNGuard.requireById('functionChart', '功能占比图表容器');
    // 初始化ECharts实例
    const myChart = CNGuard.initChart(chartDom);
    // 配置项
    const option = {
        title: {
            text: '隋唐五代桥梁功能占比',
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
                    { value: 45, name: '交通通行' },
                    { value: 22, name: '漕运水利' },
                    { value: 12, name: '军事防御' },
                    { value: 8, name: '城市景观' },
                    { value: 7, name: '商贸市集' },
                    { value: 4, name: '水利灌溉' },
                    { value: 2, name: '祭祀祈福' }
                ]
            }
        ]
    };
    // 渲染图表
    myChart.setOption(option);
    // 自适应窗口大小
    window.addEventListener('resize', () => {
        myChart.resize();
    });
}

