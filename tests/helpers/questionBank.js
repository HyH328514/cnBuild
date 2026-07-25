const fs = require('fs');
const path = require('path');

const { ROOT } = require('./dom');

// build.js 以全局脚本方式运行，题库不对外导出，
// 这里直接从源码中取出 GJ_QUESTIONS，避免在测试里复制一份题库
function readQuestionBank() {
  const source = fs.readFileSync(path.join(ROOT, 'pages/build/build.js'), 'utf8');
  const declaration = source.match(/const GJ_QUESTIONS = \[[\s\S]*?\n\];/);
  if (!declaration) {
    throw new Error('未能在 pages/build/build.js 中找到题库 GJ_QUESTIONS');
  }
  return new Function(`${declaration[0]}\nreturn GJ_QUESTIONS;`)();
}

module.exports = { readQuestionBank };
