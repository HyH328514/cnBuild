const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');

// 被测脚本是全局脚本，会在 document / window 上挂载监听。
// jsdom 的 document 在同一测试文件内是共享的，这里记录并在重新加载前清理，
// 避免上一份脚本的监听器继续操作新的 DOM。
const tracked = [];

function trackListeners() {
  [document, window].forEach(target => {
    if (target.__listenersTracked) return;
    const original = target.addEventListener.bind(target);
    target.addEventListener = (type, listener, options) => {
      tracked.push({ target, type, listener, options });
      original(type, listener, options);
    };
    target.__listenersTracked = true;
  });
}

function removeTrackedListeners() {
  while (tracked.length) {
    const { target, type, listener, options } = tracked.pop();
    target.removeEventListener(type, listener, options);
  }
}

// jsdom 不做布局，offsetWidth 恒为 0，
// 而部分页面会在容器宽度为 0 时延迟重试初始化图表，这里给出非零尺寸
function stubLayout(width = 800, height = 300) {
  const proto = window.HTMLElement.prototype;
  Object.defineProperty(proto, 'offsetWidth', { configurable: true, get: () => width });
  Object.defineProperty(proto, 'offsetHeight', { configurable: true, get: () => height });
}

// 把页面 HTML 的 <body> 内容装载到 jsdom 中，作为脚本运行所需的 DOM 环境
function loadBody(htmlRelativePath) {
  removeTrackedListeners();
  trackListeners();
  const html = fs.readFileSync(path.join(ROOT, htmlRelativePath), 'utf8');
  const bodyMatch = html.match(/<body[^>]*>([\s\S]*)<\/body>/i);
  document.body.innerHTML = bodyMatch ? bodyMatch[1] : html;
}

// ECharts 通过 CDN 引入，测试环境用桩替代，并记录每个图表实例
function stubECharts() {
  const instances = [];
  const echarts = {
    init: jest.fn(dom => {
      const instance = {
        dom,
        setOption: jest.fn(),
        resize: jest.fn(),
        showLoading: jest.fn(),
        hideLoading: jest.fn(),
        dispose: jest.fn(),
        clear: jest.fn(),
        on: jest.fn(),
        off: jest.fn()
      };
      instances.push(instance);
      return instance;
    }),
    instances
  };
  global.echarts = echarts;
  return echarts;
}

function fireDOMContentLoaded() {
  document.dispatchEvent(new window.Event('DOMContentLoaded'));
}

function click(el) {
  el.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
}

module.exports = {
  ROOT,
  loadBody,
  stubLayout,
  stubECharts,
  fireDOMContentLoaded,
  click,
  removeTrackedListeners
};
