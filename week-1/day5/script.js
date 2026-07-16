const fullUrl = document.querySelector('#full-url');
const protocol = document.querySelector('#protocol');
const host = document.querySelector('#host');
const port = document.querySelector('#port');
const serverMessage = document.querySelector('#server-message');
const flowButton = document.querySelector('#flow-button');
const flowResult = document.querySelector('#flow-result');
const flowSteps = [...document.querySelectorAll('.flow-step')];

fullUrl.textContent = window.location.href;
protocol.textContent = window.location.protocol.replace(':', '');
host.textContent = window.location.hostname || '로컬 파일';
port.textContent = window.location.port || '없음';

if (window.location.protocol === 'file:') {
  serverMessage.textContent = '현재는 파일을 직접 열었습니다. Live Server로 다시 실행해 보세요.';
} else {
  serverMessage.textContent = '현재 브라우저가 로컬 서버에 요청해서 받은 화면입니다.';
}

flowButton.addEventListener('click', async () => {
  flowResult.textContent = '브라우저가 로컬 서버에 파일을 요청하고 있습니다.';
  flowSteps.forEach((step) => step.classList.remove('active'));

  for (const step of flowSteps) {
    step.classList.add('active');
    await new Promise((resolve) => setTimeout(resolve, 450));
  }

  flowResult.textContent = '요청 완료: HTML·CSS·JavaScript를 받아 화면을 표시했습니다.';
});
