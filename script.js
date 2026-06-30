document.addEventListener('DOMContentLoaded', () => {
  const downloadBtn = document.getElementById('downloadBtn');
  const osWarning = document.getElementById('osWarning');
  const systemText = document.getElementById('systemText');

  // Detection OS simple
  const userAgent = window.navigator.userAgent;
  const platform = window.navigator.platform;
  const iosPlatforms = ['iPhone', 'iPad', 'iPod'];
  
  let isWindows = false;

  if (userAgent.indexOf('Windows') !== -1 || platform.indexOf('Win') !== -1) {
    isWindows = true;
    systemText.textContent = 'pour Windows (x64)';
  } else if (userAgent.indexOf('Mac') !== -1 || platform.indexOf('Mac') !== -1) {
    systemText.textContent = 'pour macOS';
  } else if (userAgent.indexOf('Linux') !== -1 || platform.indexOf('Linux') !== -1) {
    systemText.textContent = 'pour Linux';
  } else if (iosPlatforms.indexOf(platform) !== -1 || userAgent.indexOf('Android') !== -1) {
    systemText.textContent = 'pour Mobile';
  }

  // Si l'utilisateur n'est pas sous Windows, on lui affiche un message
  if (!isWindows) {
    osWarning.style.display = 'block';
  }

  // Animation simple au clic de téléchargement
  downloadBtn.addEventListener('click', (e) => {
    // Si on veut ajouter un effet de feedback visuel
    const originalText = downloadBtn.innerHTML;
    downloadBtn.style.transform = 'scale(0.97)';
    setTimeout(() => {
      downloadBtn.style.transform = 'translateY(-3px)';
    }, 150);
  });
});
