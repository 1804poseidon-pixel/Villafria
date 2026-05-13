function getInnerText() {
  const el = document.getElementById('example');
  document.getElementById('output').textContent = '.innerText: ' + el.innerText;
}

function getInnerHTML() {
  const el = document.getElementById('example');
  document.getElementById('output').textContent = '.innerHTML: ' + el.innerHTML;
}

function getTextContent() {
  const el = document.getElementById('example');
  document.getElementById('output').textContent = '.textContent: ' + el.textContent;
}