// Enter Trigger: pressing Enter clicks the BK search/run button when present.
document.addEventListener('keydown', function (event) {
  if (event.key === 'Enter') {
    event.preventDefault();
    const btn = document.getElementById('imgBtnRunSearch');
    if (btn) btn.click();
  }
});
