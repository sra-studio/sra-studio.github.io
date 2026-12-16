import { makePressable } from "./pressable.js";

// 可展開的防雷標題：點一下展開、再點一下收起
document.querySelectorAll(".spoiler.toggle-mode .spoiler-toggle").forEach((btn) => {
  const content = btn.nextElementSibling;
  btn.setAttribute("aria-expanded", "false");

  makePressable(btn, () => {
    const open = window.getComputedStyle(content).display !== "block";
    content.style.display = open ? "block" : "none";
    btn.setAttribute("aria-expanded", String(open));
  });
});

// 防雷黑條：點一下顯示、再點一下隱藏（電腦和手機相同）
document.querySelectorAll(".spoiler-color-black").forEach((bar) => {
  // 沒打開之前，螢幕閱讀器只會唸「防雷內容」，不會把答案唸出來
  const hiddenLabel = "防雷內容，按下顯示";
  bar.setAttribute("aria-label", hiddenLabel);

  makePressable(bar, (event) => {
    // 正在框選文字（例如要複製密碼）時不切換，避免選到一半又被蓋回去
    const selection = window.getSelection();
    if (event.type === "click" && selection && !selection.isCollapsed) return;

    const revealed = bar.classList.toggle("is-revealed");
    if (revealed) bar.removeAttribute("aria-label");
    else bar.setAttribute("aria-label", hiddenLabel);
  });
});
