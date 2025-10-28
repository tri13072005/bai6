function calculateRectangle(callback) {
  const length = parseFloat(document.getElementById('length').value);
  const width = parseFloat(document.getElementById('width').value);

  if (isNaN(length) || isNaN(width) || length <= 0 || width <= 0) {
    alert('Vui lòng nhập số hợp lệ!');
    return;
  }

  const area = length * width;
  const perimeter = 2 * (length + width);

  // Gọi callback để hiển thị kết quả
  callback(area, perimeter);
}

function displayResult(area, perimeter) {
  document.getElementById('area').innerText = `Diện tích: ${area}`;
  document.getElementById('perimeter').innerText = `Chu vi: ${perimeter}`;
}

document.getElementById('calculateBtn').addEventListener('click', function() {
  calculateRectangle(displayResult);
});
