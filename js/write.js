(() => {
"use strict";
const $ = (s) => document.querySelector(s);

const formBlock = $("#formBlock");
const resultBlock = $("#resultBlock");
const resultText = $("#resultText");
const afterBtns = $("#afterBtns");

const submitBtn = $("#submitBtn");
const backBtn = $("#backBtn");
const againBtn = $("#againBtn");
const doneBtn = $("#doneBtn");

const textarea = $("#textInput");

function goHome(){ window.location.href = "../index.html"; }

function reset(){
  // 回到初始
  resultBlock.classList.add("hidden");
  afterBtns.classList.add("hidden");
  resultText.classList.remove("show");
  formBlock.classList.remove("hidden");
  formBlock.classList.remove("fadeOut");
  textarea.value = "";
  textarea.focus();
}

function showEnd(){
  resultBlock.classList.remove("hidden");
  // 先顯示「他消失了」
  requestAnimationFrame(() => resultText.classList.add("show"));
  // 1 秒後出按鈕
  setTimeout(() => afterBtns.classList.remove("hidden"), 1000);
}

submitBtn.addEventListener("click", () => {
  // 送出：輸入框慢慢消失
  formBlock.classList.add("fadeOut");
  setTimeout(() => {
    formBlock.classList.add("hidden");
    showEnd();
  }, 550);
});

backBtn.addEventListener("click", goHome);
againBtn.addEventListener("click", reset);
doneBtn.addEventListener("click", goHome);

// 進入頁面就 focus
textarea.focus();
})();