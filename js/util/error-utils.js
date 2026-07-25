// 全站共用的错误处理工具：统一上报、DOM/依赖校验与事件回调兜底
(function (global) {
  'use strict';

  var NOTICE_ID = 'cn-error-notice';
  var NOTICE_TIMEOUT = 8000;
  var noticeTimer = null;

  function ensureNoticeEl() {
    var el = document.getElementById(NOTICE_ID);
    if (el) return el;
    if (!document.body) return null;
    el = document.createElement('div');
    el.id = NOTICE_ID;
    el.setAttribute('role', 'alert');
    el.style.cssText = [
      'position:fixed',
      'z-index:9999',
      'left:50%',
      'top:16px',
      'transform:translateX(-50%)',
      'max-width:80vw',
      'padding:10px 16px',
      'border-radius:6px',
      'background:rgba(137,52,72,0.95)',
      'color:#fff',
      'font-size:14px',
      'line-height:1.5',
      'box-shadow:0 2px 8px rgba(0,0,0,0.25)',
      'display:none'
    ].join(';');
    document.body.appendChild(el);
    return el;
  }

  // 在页面上给用户一个可见提示，避免错误只停留在控制台
  function showNotice(message) {
    var el = ensureNoticeEl();
    if (!el) return;
    el.textContent = message;
    el.style.display = 'block';
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(function () {
      el.style.display = 'none';
    }, NOTICE_TIMEOUT);
  }

  function toError(error) {
    return error instanceof Error ? error : new Error(String(error));
  }

  // 统一上报入口：控制台保留堆栈，页面给出可读提示
  function report(context, error) {
    var err = toError(error);
    console.error('[cnBuild] ' + context + '：' + err.message, err);
    showNotice(context + '失败：' + err.message);
    return err;
  }

  function requireById(id, description) {
    var el = document.getElementById(id);
    if (!el) throw new Error((description || '页面元素') + '（#' + id + '）不存在');
    return el;
  }

  function requireSelector(selector, description, root) {
    var el = (root || document).querySelector(selector);
    if (!el) throw new Error((description || '页面元素') + '（' + selector + '）不存在');
    return el;
  }

  function requireEcharts() {
    if (typeof global.echarts === 'undefined') {
      throw new Error('ECharts 脚本未加载，无法渲染图表');
    }
    return global.echarts;
  }

  // 创建图表实例，缺少依赖或容器时抛出可读错误而不是静默返回
  // container 支持传入容器元素或容器 id
  function initChart(container, description) {
    var echartsLib = requireEcharts();
    var el = typeof container === 'string' ? requireById(container, description) : container;
    if (!el) throw new Error((description || '图表容器') + '不存在');
    return echartsLib.init(el);
  }

  // 包装事件回调：回调内的异常会被上报，而不是被浏览器静默吞掉
  function guard(context, fn) {
    return function () {
      try {
        return fn.apply(this, arguments);
      } catch (error) {
        report(context, error);
      }
    };
  }

  // 包装一次性初始化逻辑，单个模块失败不影响其余模块
  function run(context, fn) {
    try {
      return fn();
    } catch (error) {
      report(context, error);
    }
  }

  function describeTarget(target) {
    return target.src || target.href || target.tagName;
  }

  // 捕获阶段监听：资源（图片/脚本/样式）加载失败不会冒泡，只能在这里拿到
  global.addEventListener('error', function (event) {
    var target = event.target;
    if (target && target !== global && target.tagName) {
      var tag = target.tagName.toUpperCase();
      if (tag === 'IMG' || tag === 'SCRIPT' || tag === 'LINK') {
        var url = describeTarget(target);
        console.error('[cnBuild] 资源加载失败：' + url);
        target.setAttribute('data-load-failed', 'true');
        if (tag === 'IMG') {
          target.alt = '图片加载失败：' + url;
        } else if (tag === 'SCRIPT') {
          // 脚本缺失会直接导致页面功能不可用，需要让用户看到
          showNotice('脚本加载失败，部分功能不可用：' + url);
        }
        return;
      }
    }
    report('未捕获的脚本错误', event.error || event.message);
  }, true);

  global.addEventListener('unhandledrejection', function (event) {
    report('未处理的异步错误', event.reason);
  });

  global.CNGuard = {
    report: report,
    showNotice: showNotice,
    requireById: requireById,
    requireSelector: requireSelector,
    requireEcharts: requireEcharts,
    initChart: initChart,
    guard: guard,
    run: run
  };
})(window);
