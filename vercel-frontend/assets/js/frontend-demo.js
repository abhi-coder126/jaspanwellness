window.showFrontendDemo = function () {
  let dialog = document.getElementById('frontend-demo-dialog');
  if (!dialog) {
    dialog = document.createElement('dialog');
    dialog.id = 'frontend-demo-dialog';
    dialog.style.cssText = 'border:1px solid #cbd5e1;border-radius:16px;padding:28px;max-width:420px;width:calc(100% - 32px);color:#0f172a;box-shadow:0 24px 70px #0003';
    dialog.innerHTML = '<h2 style="font-size:22px;font-weight:700;margin-bottom:12px">Frontend preview</h2><p>No request has been sent or saved. Forms are shown for demonstration only.</p><button type="button" style="margin-top:20px;padding:10px 24px;border-radius:8px;background:#0f172a;color:white">Close</button>';
    dialog.querySelector('button').addEventListener('click', () => dialog.close());
    document.body.appendChild(dialog);
  }
  dialog.showModal();
};
document.addEventListener('submit', function(event) {
  event.preventDefault();
  event.stopImmediatePropagation();
  window.showFrontendDemo();
}, true);
