var popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'))
popoverTriggerList.map(function (el) {
  return new bootstrap.Popover(el)
})

var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'))
tooltipTriggerList.map(function (el) {
  return new bootstrap.Tooltip(el)
})

function showToast() {
  var toast = new bootstrap.Toast(document.getElementById('mcdToast'));
  toast.show();
}

window.onload = function () {
    var toastEl = document.getElementById('mcdToast');
    var toast = new bootstrap.Toast(toastEl);
    toast.show();
};