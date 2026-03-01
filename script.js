function copyPrompt(btn) {
  const card = btn.closest('.card');
  const promptText = card.querySelector('.prompt-box').innerText;

  navigator.clipboard.writeText(promptText)
    .then(() => {
      activateCopiedState(btn);
    })
    .catch(() => {
      // Fallback para navegadores sin soporte de Clipboard API (ej: file://)
      const textarea = document.createElement('textarea');
      textarea.value = promptText;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      activateCopiedState(btn);
    });
}

function activateCopiedState(btn) {
  const originalText = btn.innerHTML;
  btn.innerHTML = '¡Copiado! ✅';
  btn.classList.add('btn-copied');
  btn.disabled = true;

  setTimeout(() => {
    btn.innerHTML = originalText;
    btn.classList.remove('btn-copied');
    btn.disabled = false;
  }, 2000);
}
