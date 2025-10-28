// Sau khi bấm nút, hiện "Đang xử lý..." rồi đổi sau 2 giây
document.getElementById('calculateBtn').addEventListener('click', function() {
  const msg = document.getElementById('timeoutMsg');
  msg.innerText = "⏳ Đang xử lý...";

  setTimeout(() => {
    msg.innerText = "✅ Hoàn tất tính toán sau 2 giây!";
  }, 2000);
});
