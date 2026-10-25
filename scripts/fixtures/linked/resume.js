export function bindResume() {
  document.querySelector('.resume').addEventListener('click', () => {
    document.dispatchEvent(new CustomEvent('resume'));
  });
}
