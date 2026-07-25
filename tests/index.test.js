const { loadBody, fireDOMContentLoaded, click } = require('./helpers/dom');

const q = selector => document.querySelector(selector);
const qa = selector => Array.from(document.querySelectorAll(selector));

const PERIOD_LABELS = [
  '原始社会',
  '商周时期',
  '秦汉时期',
  '三国两晋南北朝',
  '隋唐五代时期',
  '宋辽金元时期',
  '明清时期'
];
const PERIOD_FOLDERS = ['one', 'two', 'three', 'four', 'five', 'six', 'seven'];

function loadHome() {
  loadBody('index.html');
  jest.isolateModules(() => {
    require('../js/page/index.js');
  });
  fireDOMContentLoaded();
}

function items() {
  return qa('.carousel-ul li');
}

function wheel(target, deltaY) {
  target.dispatchEvent(new window.WheelEvent('wheel', { deltaY, bubbles: true, cancelable: true }));
}

function mouse(target, type, clientX = 0) {
  target.dispatchEvent(new window.MouseEvent(type, { clientX, bubbles: true }));
}

// jsdom 中未布局的元素宽度恒为 0，进度条计算需要真实尺寸
function stubProgressBarRect(width = 700) {
  q('.z_progress-bar').getBoundingClientRect = () => ({
    left: 0,
    right: width,
    top: 0,
    bottom: 20,
    width,
    height: 20
  });
  return width;
}

function progressPercent(index) {
  return `${(index * 0.1428 + 0.0714) * 100}%`;
}

describe('index.js 首页轮播与时间轴', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    // 初始化时会打印每个建筑的跳转地址，测试中静音
    jest.spyOn(console, 'log').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.useRealTimers();
    jest.restoreAllMocks();
  });

  describe('轮播图', () => {
    test('初始化生成 7 个文本与图片交替的条目', () => {
      loadHome();

      expect(items()).toHaveLength(7);
      items().forEach((li, index) => {
        if (index % 2 === 0) {
          expect(li.querySelector('.text-item')).not.toBeNull();
          expect(li.querySelector('img')).toBeNull();
        } else {
          expect(li.querySelector('.text-item')).toBeNull();
          expect(li.querySelector('img').getAttribute('src')).toBe(
            `./assets/img/one/img${(index - 1) / 2}.webp`
          );
        }
      });
    });

    test('向下滚动使内容整体偏移一位', () => {
      loadHome();
      const secondTextBefore = items()[2].textContent.trim();

      wheel(q('.carousel'), 120);

      // 偏移 1 后首个 li 变为图片，原先第三位的文本前移一位
      expect(items()[0].querySelector('img').getAttribute('src')).toBe(
        './assets/img/one/img0.webp'
      );
      expect(items()[1].textContent.trim()).toBe(secondTextBefore);
    });

    test('偏移量被限制在 0 到 3 之间', () => {
      loadHome();

      for (let i = 0; i < 10; i++) wheel(q('.carousel'), 120);
      // 最大偏移为 3：首个 li 对应 baseIndex 3，即第 2 张图片
      expect(items()[0].querySelector('img').getAttribute('src')).toBe(
        './assets/img/one/img1.webp'
      );

      for (let i = 0; i < 10; i++) wheel(q('.carousel'), -120);
      // 偏移回到 0：首个 li 重新变为文本
      expect(items()[0].querySelector('.text-item')).not.toBeNull();
    });

    test('滚轮事件阻止页面默认滚动', () => {
      loadHome();
      const event = new window.WheelEvent('wheel', { deltaY: 120, cancelable: true });

      q('.carousel').dispatchEvent(event);

      expect(event.defaultPrevented).toBe(true);
    });

    test('切换时期会重置偏移并渲染该时期的图片', () => {
      loadHome();
      wheel(q('.carousel'), 120);

      window.updateCarouselByTimeIndex(4);

      expect(items()[0].querySelector('.text-item')).not.toBeNull();
      expect(items()[1].querySelector('img').getAttribute('src')).toBe(
        './assets/img/five/img0.webp'
      );
    });

    test('resetCarouselItemImg 将偏移复位', () => {
      loadHome();
      wheel(q('.carousel'), 120);
      wheel(q('.carousel'), 120);

      window.resetCarouselItemImg();

      expect(items()[0].querySelector('.text-item')).not.toBeNull();
    });
  });

  describe('时间轴', () => {
    test('为每个时期渲染标记与建筑弹窗', () => {
      loadHome();
      const markers = qa('.z_time-marker');

      expect(markers.map(marker => marker.childNodes[0].textContent)).toEqual(PERIOD_LABELS);
      markers.forEach((marker, index) => {
        const popup = marker.querySelector('.z_time-popup');
        expect(popup.querySelector('.z_popup-title').textContent).toBe(
          `${PERIOD_LABELS[index]}建筑类型`
        );
        expect(popup.querySelectorAll('.z_popup-item')).toHaveLength(4);
      });
    });

    test('初始进度条对应第一个时期', () => {
      loadHome();

      expect(q('.z_progress-indicator').style.width).toBe(progressPercent(0));
      expect(q('.z_progress-thumb').style.left).toBe(progressPercent(0));
    });

    test('点击时间标记切换时期并联动轮播图', () => {
      loadHome();

      click(qa('.z_time-marker')[3]);

      expect(q('.z_progress-indicator').style.width).toBe(progressPercent(3));
      expect(items()[1].querySelector('img').getAttribute('src')).toBe(
        './assets/img/four/img0.webp'
      );
    });

    test('滚轮切换时期并在冷却时间内节流', () => {
      loadHome();

      wheel(q('.z_timeline'), 120);
      expect(q('.z_progress-indicator').style.width).toBe(progressPercent(1));

      // 冷却期内的滚动被忽略
      wheel(q('.z_timeline'), 120);
      expect(q('.z_progress-indicator').style.width).toBe(progressPercent(1));

      jest.advanceTimersByTime(150);
      wheel(q('.z_timeline'), 120);
      expect(q('.z_progress-indicator').style.width).toBe(progressPercent(2));

      jest.advanceTimersByTime(150);
      wheel(q('.z_timeline'), -120);
      expect(q('.z_progress-indicator').style.width).toBe(progressPercent(1));
    });

    test('时期索引不会越界', () => {
      loadHome();

      for (let i = 0; i < 10; i++) {
        wheel(q('.z_timeline'), -120);
        jest.advanceTimersByTime(150);
      }
      expect(q('.z_progress-indicator').style.width).toBe(progressPercent(0));

      for (let i = 0; i < 10; i++) {
        wheel(q('.z_timeline'), 120);
        jest.advanceTimersByTime(150);
      }
      expect(q('.z_progress-indicator').style.width).toBe(progressPercent(6));
    });

    test('轮播区域内的滚动不会切换时期', () => {
      loadHome();

      wheel(q('.carousel'), 120);

      expect(q('.z_progress-indicator').style.width).toBe(progressPercent(0));
    });

    test('点击进度条跳转到最近的时期', () => {
      loadHome();
      const width = stubProgressBarRect();

      mouse(q('.z_progress-bar'), 'click', width / 2);

      expect(q('.z_progress-indicator').style.width).toBe(progressPercent(3));
    });

    test('拖拽滑块切换时期，松开后停止响应', () => {
      loadHome();
      const width = stubProgressBarRect();

      mouse(q('.z_progress-thumb'), 'mousedown');
      mouse(document, 'mousemove', width);
      expect(q('.z_progress-indicator').style.width).toBe(progressPercent(6));

      mouse(document, 'mouseup');
      mouse(document, 'mousemove', 0);
      expect(q('.z_progress-indicator').style.width).toBe(progressPercent(6));
    });

    test('鼠标移出页面同样结束拖拽', () => {
      loadHome();
      const width = stubProgressBarRect();

      mouse(q('.z_progress-thumb'), 'mousedown');
      mouse(document, 'mousemove', width);
      mouse(document.body, 'mouseleave');
      mouse(document, 'mousemove', 0);

      expect(q('.z_progress-indicator').style.width).toBe(progressPercent(6));
    });

    test('悬停标记显示弹窗，移出后延迟隐藏', () => {
      loadHome();
      const marker = qa('.z_time-marker')[2];
      const popup = marker.querySelector('.z_time-popup');

      marker.dispatchEvent(new window.MouseEvent('mouseenter'));
      expect(popup.classList.contains('show')).toBe(true);

      marker.dispatchEvent(new window.MouseEvent('mouseleave'));
      expect(popup.classList.contains('show')).toBe(true);

      jest.advanceTimersByTime(200);
      expect(popup.classList.contains('show')).toBe(false);
    });

    test('切换悬停标记时只显示当前弹窗', () => {
      loadHome();
      const [first, second] = qa('.z_time-marker');

      first.dispatchEvent(new window.MouseEvent('mouseenter'));
      second.dispatchEvent(new window.MouseEvent('mouseenter'));

      expect(first.querySelector('.z_time-popup').classList.contains('show')).toBe(false);
      expect(second.querySelector('.z_time-popup').classList.contains('show')).toBe(true);
    });

    test('弹窗超出视口右侧时贴右显示', () => {
      loadHome();
      const marker = qa('.z_time-marker')[6];
      const popup = marker.querySelector('.z_time-popup');
      popup.getBoundingClientRect = () => ({ left: 900, right: window.innerWidth + 100 });

      marker.dispatchEvent(new window.MouseEvent('mouseenter'));

      expect(popup.style.right).toBe('0px');
      expect(popup.style.left).toBe('auto');
      expect(popup.style.transform).toBe('translateX(0)');
    });

    test('弹窗超出视口左侧时贴左显示', () => {
      loadHome();
      const marker = qa('.z_time-marker')[0];
      const popup = marker.querySelector('.z_time-popup');
      popup.getBoundingClientRect = () => ({ left: -20, right: 100 });

      marker.dispatchEvent(new window.MouseEvent('mouseenter'));

      expect(popup.style.left).toBe('0px');
      expect(popup.style.right).toBe('auto');
      expect(popup.style.transform).toBe('translateX(0)');
    });

    test('弹窗在视口内时居中显示', () => {
      loadHome();
      const marker = qa('.z_time-marker')[3];
      const popup = marker.querySelector('.z_time-popup');
      popup.getBoundingClientRect = () => ({ left: 300, right: 500 });

      marker.dispatchEvent(new window.MouseEvent('mouseenter'));

      expect(popup.style.left).toBe('50%');
      expect(popup.style.transform).toBe('translateX(-50%)');
    });

    test('悬停弹窗本身会取消隐藏计时', () => {
      loadHome();
      const marker = qa('.z_time-marker')[1];
      const popup = marker.querySelector('.z_time-popup');

      marker.dispatchEvent(new window.MouseEvent('mouseenter'));
      marker.dispatchEvent(new window.MouseEvent('mouseleave'));
      popup.dispatchEvent(new window.MouseEvent('mouseover', { bubbles: true }));
      jest.advanceTimersByTime(200);

      expect(popup.classList.contains('show')).toBe(true);
    });

    test('移出弹窗后延迟隐藏', () => {
      loadHome();
      const marker = qa('.z_time-marker')[1];
      const popup = marker.querySelector('.z_time-popup');

      marker.dispatchEvent(new window.MouseEvent('mouseenter'));
      popup.dispatchEvent(new window.MouseEvent('mouseleave', { bubbles: true }));
      jest.advanceTimersByTime(200);

      expect(popup.classList.contains('show')).toBe(false);
    });

    test('弹窗中的建筑项指向对应时期的详情页', () => {
      loadHome();
      const marker = qa('.z_time-marker')[5];
      const buildings = Array.from(marker.querySelectorAll('.z_popup-item'));

      expect(buildings.map(item => item.querySelector('strong').textContent)).toEqual([
        '民居',
        '官府',
        '皇宫',
        '桥梁'
      ]);

      // jsdom 不允许替换 location，改为校验跳转前记录的目标地址
      jest.spyOn(console, 'error').mockImplementation(() => {});
      click(buildings[2]);

      expect(console.log).toHaveBeenCalledWith(`./pages/${PERIOD_FOLDERS[5]}/huanggong.html`);
    });

    test('提示文案在定时结束后隐藏', () => {
      loadHome();

      jest.advanceTimersByTime(3000);
      expect(q('.z_scroll-hint').style.opacity).toBe('0');
      jest.advanceTimersByTime(1000);
      expect(q('.z_scroll-hint').style.display).toBe('none');

      jest.advanceTimersByTime(1000);
      expect(q('.z_current-period').style.opacity).toBe('0');
      jest.advanceTimersByTime(1000);
      expect(q('.z_current-period').classList.contains('show')).toBe(false);
    });
  });
});
