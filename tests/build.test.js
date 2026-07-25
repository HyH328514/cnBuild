const { loadBody, fireDOMContentLoaded, click } = require('./helpers/dom');
const { readQuestionBank } = require('./helpers/questionBank');

const QUESTION_BANK = readQuestionBank();

// 载入答题小游戏脚本并触发页面初始化
function loadGame() {
  loadBody('pages/build/build.html');
  jest.isolateModules(() => {
    require('../pages/build/build.js');
  });
  fireDOMContentLoaded();
}

const q = selector => document.querySelector(selector);
const options = () => Array.from(document.querySelectorAll('.option-btn'));
const diffBtn = level => q(`.diff-btn[data-level="${level}"]`);

// 依据题面文本在题库中找到正确选项索引
function correctIndex() {
  const text = q('.question-text').textContent;
  return QUESTION_BANK.find(item => item.question === text).answer;
}

function answerCurrent({ correct }) {
  const answer = correctIndex();
  const index = correct ? answer : (answer + 1) % options().length;
  click(options()[index]);
  jest.advanceTimersByTime(1500);
}

describe('build.js 古建答题小游戏', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.spyOn(console, 'log').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.useRealTimers();
    jest.restoreAllMocks();
  });

  test('初始化时默认选中简单难度并渲染第一题', () => {
    loadGame();

    expect(diffBtn(3).classList.contains('active')).toBe(true);
    expect(q('.score-count').textContent).toBe('0');
    expect(q('.question-count').textContent).toBe('1/3');
    expect(q('.progress-fill').style.width).toBe('0%');
    expect(q('.question-text').textContent).not.toBe('');
    expect(options()).toHaveLength(4);
  });

  test('切换难度会重新出题并重置分数与进度', () => {
    loadGame();
    answerCurrent({ correct: true });
    expect(q('.score-count').textContent).toBe('10');

    click(diffBtn(7));

    expect(diffBtn(7).classList.contains('active')).toBe(true);
    expect(diffBtn(3).classList.contains('active')).toBe(false);
    expect(q('.score-count').textContent).toBe('0');
    expect(q('.question-count').textContent).toBe('1/7');
    expect(q('.progress-fill').style.width).toBe('0%');
  });

  test('答对时加十分、标记正确选项并禁用全部选项', () => {
    loadGame();
    const answer = correctIndex();
    const chosen = options()[answer];

    click(chosen);

    expect(chosen.classList.contains('correct')).toBe(true);
    expect(options().every(btn => btn.disabled)).toBe(true);
    expect(q('.score-count').textContent).toBe('10');
  });

  test('答错时不加分、标出正确答案并标记所选项为错误', () => {
    loadGame();
    const answer = correctIndex();
    const wrongIndex = (answer + 1) % options().length;
    const chosen = options()[wrongIndex];

    click(chosen);

    expect(chosen.classList.contains('wrong')).toBe(true);
    expect(options()[answer].classList.contains('correct')).toBe(true);
    expect(q('.score-count').textContent).toBe('0');
  });

  test('答题后延迟进入下一题并更新进度条与计数', () => {
    loadGame();
    const firstQuestion = q('.question-text').textContent;

    click(options()[0]);
    expect(q('.question-count').textContent).toBe('1/3');

    jest.advanceTimersByTime(1500);

    expect(q('.question-count').textContent).toBe('2/3');
    expect(q('.progress-fill').style.width).toBe(`${(1 / 3) * 100}%`);
    expect(q('.question-text').textContent).not.toBe(firstQuestion);
  });

  test('全部答对后弹出通关弹窗并给出满分等级', () => {
    loadGame();
    for (let i = 0; i < 3; i++) {
      answerCurrent({ correct: true });
    }

    expect(q('.success-modal').style.display).toBe('flex');
    expect(q('.final-score').textContent).toBe('30');
    expect(q('.score-level').textContent).toBe('🏆 古建大师！');
    expect(q('.options').innerHTML).toBe('');
  });

  test('得分比例决定通关等级文案', () => {
    const cases = [
      { correctCount: 4, level: '🌟 古建达人！' },
      { correctCount: 2, level: '📚 继续努力！' },
      { correctCount: 0, level: '💡 加油学习！' }
    ];

    cases.forEach(({ correctCount, level }) => {
      loadGame();
      click(diffBtn(5));
      for (let i = 0; i < 5; i++) {
        answerCurrent({ correct: i < correctCount });
      }
      expect(q('.score-level').textContent).toBe(level);
    });
  });

  test('关闭弹窗按钮会隐藏弹窗并重新开始游戏', () => {
    loadGame();
    for (let i = 0; i < 3; i++) {
      answerCurrent({ correct: true });
    }

    click(q('.close-modal'));

    expect(q('.success-modal').style.display).toBe('none');
    expect(q('.score-count').textContent).toBe('0');
    expect(q('.question-count').textContent).toBe('1/3');
    expect(options()).toHaveLength(4);
  });

  test('重新开始按钮会重置分数并重新出题', () => {
    loadGame();
    answerCurrent({ correct: true });

    click(q('.restart-btn'));

    expect(q('.score-count').textContent).toBe('0');
    expect(q('.question-count').textContent).toBe('1/3');
  });

  test('答题反馈会播放对应音效提示', () => {
    loadGame();
    const answer = correctIndex();

    click(options()[answer]);
    expect(console.log).toHaveBeenCalledWith('播放正确音效 🎵');

    jest.advanceTimersByTime(1500);
    answerCurrent({ correct: false });
    expect(console.log).toHaveBeenCalledWith('播放错误音效 🚨');
  });

  test('随机抽题结果始终来自题库且互不重复', () => {
    for (let round = 0; round < 5; round++) {
      loadGame();
      click(diffBtn(7));

      const asked = [];
      for (let i = 0; i < 7; i++) {
        const text = q('.question-text').textContent;
        expect(QUESTION_BANK.some(item => item.question === text)).toBe(true);
        expect(asked).not.toContain(text);
        asked.push(text);
        answerCurrent({ correct: true });
      }
    }
  });
});
