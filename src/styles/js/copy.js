// 點擊（或按 Enter／空白鍵）複製：
//   class="copyText" 複製 title 屬性的內容
//   class="copyCode" 複製元素本身的文字
import { makePressable } from "./pressable.js";

const popup = document.getElementById("copyPopup");
const message = popup?.querySelector("[data-copy-message]");
let hideTimer;

async function copy(text) {
  await navigator.clipboard.writeText(text);
  if (!popup || !message) return;

  // 每次都重新放入文字，螢幕閱讀器才會唸出來
  clearTimeout(hideTimer);
  message.textContent = "";
  requestAnimationFrame(() => {
    message.textContent = "已複製到剪貼簿";
    popup.classList.add("show");
  });
  hideTimer = setTimeout(() => popup.classList.remove("show"), 2000);
}

document.querySelectorAll(".copyText").forEach((el) => {
  const text = el.getAttribute("title");
  makePressable(el, (event) => {
    event.preventDefault();
    copy(text);
  });
});

document.querySelectorAll(".copyCode").forEach((el) => {
  makePressable(el, () => copy(el.innerText));
});
