const textSize = document.querySelector('#text-size');
const preview = document.querySelector('#demo-preview');
const textValue = document.querySelector('#text-value');

function updateTextPreview() {
  preview.style.setProperty('--text-scale', textSize.valueAsNumber / 100);
  textValue.value = `${textSize.value}%`;
  textSize.setAttribute('aria-valuetext', textValue.value);
}

textSize.addEventListener('input', updateTextPreview);
updateTextPreview();
