import chokidar from 'chokidar';
import { execSync } from 'child_process';

let timer = null;
const DEBOUNCE_MS = 3000;

const IGNORE_PATTERNS = [
  /node_modules/,
  /\.git/,
  /\.env/,
  /package-lock\.json/,
];

function shouldIgnore(path) {
  return IGNORE_PATTERNS.some(pattern => pattern.test(path));
}

function autoCommit(changedPath) {
  try {
    execSync('git add .');
    execSync(`git commit -m "auto: ${changedPath.replace(/\\/g, '/')}"`);
    execSync('git push');
    console.log(`✅ Pushed: ${changedPath}`);
  } catch (err) {
    if (err.message.includes('nothing to commit')) {
      console.log('ℹ️  변경사항 없음, 스킵');
    } else {
      console.error('❌ Git 오류:', err.message);
    }
  }
}

chokidar.watch('.', { ignoreInitial: true }).on('all', (event, path) => {
  if (shouldIgnore(path)) return;
  console.log(`📝 변경 감지: [${event}] ${path}`);
  clearTimeout(timer);
  timer = setTimeout(() => autoCommit(path), DEBOUNCE_MS);
});

console.log('👀 파일 감시 시작... (Ctrl+C로 종료)');