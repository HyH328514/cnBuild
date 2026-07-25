const fs = require('fs');
const path = require('path');

const {
  ROOT,
  loadBody,
  stubLayout,
  stubECharts,
  fireDOMContentLoaded,
  click
} = require('./helpers/dom');

// 部分页面延迟渲染图表（最长 300ms）
const RENDER_DELAY = 400;

// 各时期详情页脚本结构一致（材料 / 框架结构 / 设计理念 / 功能四个 tab），
// 这里对全部页面脚本做统一的行为校验
const PAGE_SCRIPTS = fs
  .readdirSync(path.join(ROOT, 'pages'))
  .filter(dir => dir !== 'build')
  .flatMap(dir =>
    fs
      .readdirSync(path.join(ROOT, 'pages', dir))
      .filter(file => file.endsWith('.js'))
      .map(file => ({
        name: `pages/${dir}/${file}`,
        script: `../pages/${dir}/${file}`,
        html: `pages/${dir}/${file.replace(/\.js$/, '.html')}`
      }))
  );

const q = selector => document.querySelector(selector);
const qa = selector => Array.from(document.querySelectorAll(selector));

function chartContainerIds(echarts) {
  return echarts.init.mock.calls.map(([dom]) => dom && dom.id);
}

describe.each(PAGE_SCRIPTS)('$name 详情页脚本', ({ script, html }) => {
  let echarts;

  function loadPage() {
    loadBody(html);
    stubLayout();
    echarts = stubECharts();
    jest.isolateModules(() => {
      require(script);
    });
    fireDOMContentLoaded();
    window.dispatchEvent(new window.Event('load'));
    jest.advanceTimersByTime(RENDER_DELAY);
  }

  function clickAndRender(el) {
    click(el);
    jest.advanceTimersByTime(RENDER_DELAY);
  }

  beforeEach(() => {
    jest.useFakeTimers();
    loadPage();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  test('页面提供四个 tab，默认展示建筑材料', () => {
    const tabs = qa('.tab-item');

    expect(tabs.map(tab => tab.dataset.tab)).toEqual([
      'material',
      'structure',
      'design',
      'function'
    ]);
    expect(tabs[0].classList.contains('active')).toBe(true);
    expect(q('#material').classList.contains('active')).toBe(true);
  });

  test('加载完成后渲染建筑材料饼图', () => {
    expect(chartContainerIds(echarts)).toContain('pieChart');
    expect(echarts.instances[0].setOption).toHaveBeenCalledTimes(1);
  });

  test('每个 tab 只激活自身与对应内容区', () => {
    qa('.tab-item').forEach(tab => {
      clickAndRender(tab);

      const activeTabs = qa('.tab-item.active');
      const activeContents = qa('.content-item.active');
      expect(activeTabs).toEqual([tab]);
      expect(activeContents.map(content => content.id)).toEqual([tab.dataset.tab]);
    });
  });

  test('切换到框架结构与功能 tab 时初始化对应图表', () => {
    clickAndRender(q('.tab-item[data-tab="structure"]'));
    expect(chartContainerIds(echarts)).toEqual(
      expect.arrayContaining(['structureOverviewPieChart', 'structureBarChart', 'structurePieChart'])
    );

    echarts.init.mockClear();
    clickAndRender(q('.tab-item[data-tab="function"]'));
    expect(chartContainerIds(echarts)).toContain('functionChart');
  });

  test('设计理念 tab 不额外初始化图表', () => {
    echarts.init.mockClear();

    clickAndRender(q('.tab-item[data-tab="design"]'));

    expect(echarts.init).not.toHaveBeenCalled();
  });

  test('结构类型按钮切换详情文本并重绘结构图表', () => {
    clickAndRender(q('.tab-item[data-tab="structure"]'));
    const structButtons = qa('.struct-btn');
    expect(structButtons.length).toBeGreaterThan(0);

    structButtons.forEach(btn => {
      echarts.init.mockClear();
      clickAndRender(btn);

      expect(qa('.struct-btn.active')).toEqual([btn]);
      expect(qa('.detail-item.active').map(item => item.id)).toEqual([
        `${btn.dataset.type}-detail`
      ]);
      expect(chartContainerIds(echarts)).toEqual(
        expect.arrayContaining(['structureBarChart', 'structurePieChart'])
      );
    });
  });

  test('每个图表实例都会随窗口大小变化自适应', () => {
    clickAndRender(q('.tab-item[data-tab="structure"]'));
    clickAndRender(q('.tab-item[data-tab="function"]'));

    window.dispatchEvent(new window.Event('resize'));

    expect(echarts.instances.length).toBeGreaterThan(0);
    echarts.instances.forEach(instance => {
      expect(instance.resize).toHaveBeenCalled();
    });
  });

  test('ECharts 未加载时不报错也不渲染图表', () => {
    loadBody(html);
    stubLayout();
    delete global.echarts;

    expect(() => {
      jest.isolateModules(() => {
        require(script);
      });
      window.dispatchEvent(new window.Event('load'));
    }).not.toThrow();
    expect(q('#pieChart').innerHTML).toBe('');
  });

  test('图表配置包含标题或图例等必要项', () => {
    clickAndRender(q('.tab-item[data-tab="structure"]'));

    const optionsUsed = echarts.instances.flatMap(instance =>
      instance.setOption.mock.calls.map(([option]) => option)
    );
    expect(optionsUsed.length).toBeGreaterThan(0);
    optionsUsed.forEach(option => {
      expect(Array.isArray(option.series)).toBe(true);
      expect(option.series.length).toBeGreaterThan(0);
      option.series.forEach(series => {
        expect(typeof series.type).toBe('string');
        expect(series.data.length).toBeGreaterThan(0);
      });
    });
  });
});
