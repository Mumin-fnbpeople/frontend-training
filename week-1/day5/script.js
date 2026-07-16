// ============================================================
// script.js — 화면의 "동작"을 담당합니다.
// 버튼을 눌렀을 때 무슨 일이 일어날지 여기에 적습니다.
// ============================================================

// [1] 화면에서 다룰 요소들을 미리 골라 둡니다.
//     document.querySelector('#id') = "이 id를 가진 요소 하나를 찾아 줘"
//     한 번 찾아 변수에 담아 두면 아래에서 계속 재사용할 수 있습니다.
const nameInput = document.querySelector('#item-name');       // 물건 이름 입력창
const categorySelect = document.querySelector('#item-category'); // 분류 선택 상자
const addButton = document.querySelector('#add-button');      // 담기 버튼
const cartList = document.querySelector('#cart-list');        // 물건이 쌓이는 목록(ul)
const count = document.querySelector('#count');               // 담은 개수 숫자
const emptyNote = document.querySelector('#empty-note');       // "담은 물건 없음" 안내 문구
const jsStatus = document.querySelector('#js-status');        // 하단 연결 상태 문구

// [2] "담은 물건 개수"를 다시 계산해서 화면에 보여 줍니다.
//     cartList.children = 목록 안에 들어 있는 항목(li)들
//     .length = 그 개수. 항목이 늘거나 줄 때마다 이 함수를 불러 줍니다.
function updateCount() {
  const total = cartList.children.length; // 지금 담긴 항목 개수
  count.textContent = total;

  // 개수가 0이면 안내 문구를 보여 주고, 1개 이상이면 숨깁니다.
  //   classList.toggle('hidden', 조건) =
  //     조건이 true면 'hidden' class를 붙이고(숨김), false면 뗍니다(보임).
  emptyNote.classList.toggle('hidden', total > 0);
}

// [3] "물건을 담는 동작"을 함수 하나로 정리해 둡니다.
//     버튼 클릭과 Enter 키 두 곳에서 똑같이 불러 쓰기 위해 함수로 뺐습니다.
function addItem() {
  const name = nameInput.value.trim(); // 입력창에 쓴 물건 이름
  const category = categorySelect.value; // 선택한 분류

  // (검사 1) 이름이 비어 있으면 알림창을 띄우고 멈춥니다.
  //   alert(...) = 화면 가운데에 뜨는 브라우저 기본 알림창
  if (name === '') {
    alert('물건 이름을 입력해 주세요.');
    nameInput.focus(); // 다시 입력하기 쉽게 커서를 입력창에 둠
    return;
  }

  // (검사 2) 이미 같은 이름이 목록에 있으면 중복으로 담지 않습니다.
  //   querySelectorAll('.name') = 목록에 있는 모든 이름(span)을 모아 옵니다.
  //   Array.from(...) = 그 묶음을 배열로 바꿔 .some을 쓸 수 있게 합니다.
  //   .some(조건) = 하나라도 조건에 맞으면 true.
  const names = Array.from(cartList.querySelectorAll('.name'));
  const isDuplicate = names.some((el) => el.textContent === name);
  if (isDuplicate) {
    alert('이미 담은 물건이에요.');
    nameInput.value = '';
    nameInput.focus();
    return;
  }

  const li = document.createElement('li');

  li.innerHTML =
    '<span class="name">' + name + '</span>' +
    '<span class="category">' + category + '</span>' +
    '<button type="button">삭제</button>';

  li.querySelector('button').addEventListener('click', () => {
    li.remove();   // 이 항목을 목록에서 제거
    updateCount(); // 개수 다시 계산
  });
  // 새 항목을 목록 맨 "위"에 붙입니다.
  //   prepend = 맨 앞에 추가(최신이 위로). appendChild였다면 맨 아래에 추가됩니다.
  cartList.prepend(li);
  updateCount(); // 개수 다시 계산

  nameInput.value = ''; // 입력창 내용 지우기
  nameInput.focus();    // 입력창에 커서 두기
}

// [3-1] "담기" 버튼을 클릭하면 위에서 만든 addItem 함수를 실행합니다.
//       addEventListener('click', ...) = "클릭되면 이 함수를 실행해 줘"
addButton.addEventListener('click', addItem);

// [3-2] 입력창에서 Enter 키를 눌러도 담기가 되도록 합니다.
//       'keydown' = 키를 누르는 순간 실행
//       event.key === 'Enter' = 방금 누른 키가 Enter인지 확인
//       event.isComposing = 한글처럼 글자를 "조합 중"인지 여부.
//         한글 입력 중 Enter를 누르면 조합을 끝내는 Enter와 실제 Enter가
//         연달아 들어와 두 번 담기는 문제가 있어, 조합 중이면 건너뜁니다.
nameInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && !event.isComposing) {
    addItem(); // 버튼을 누른 것과 똑같이 담기 실행
  }
});

// [4] script.js가 정상적으로 실행됐다는 표시입니다.
//     이 문구가 보이면 JavaScript 파일이 연결됐다는 뜻입니다.
jsStatus.textContent = 'JavaScript 연결됨 · script.js 200';
