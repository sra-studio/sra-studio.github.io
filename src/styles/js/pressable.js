// 讓不是 <button> 的元素（複製用的文字、防雷內容）也能用鍵盤操作：
// 可以用 Tab 選到，按 Enter 或空白鍵等於點擊，螢幕閱讀器會把它當成按鈕。
export function makePressable(el, onPress) {
  el.setAttribute("role", "button");
  el.tabIndex = 0;
  el.addEventListener("click", onPress);
  el.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault(); // 空白鍵不要捲動頁面
    if (!event.repeat) onPress(event);
  });
}
