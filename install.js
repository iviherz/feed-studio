'use strict';
let installPrompt;
function showInstallButton(){
 if(document.querySelector('.install-banner'))return;
 const banner=document.createElement('aside');
 banner.className='install-banner';
 banner.innerHTML='<img src="icons/icon-192.png" alt=""><span>Feed Studio<br>Instalá tu planificador</span><button class="install-button">Instalar</button><button class="dismiss-install" aria-label="Cerrar aviso">×</button>';
 banner.querySelector('.dismiss-install').onclick=()=>banner.remove();
 banner.querySelector('.install-button').onclick=async()=>{
  if(!installPrompt)return;
  await installPrompt.prompt();
  const choice=await installPrompt.userChoice;
  if(choice.outcome==='accepted')banner.remove();
  installPrompt=null;
 };
 document.body.appendChild(banner);
}
window.addEventListener('beforeinstallprompt',event=>{
 event.preventDefault();installPrompt=event;showInstallButton();
});
window.addEventListener('appinstalled',()=>{
 document.querySelector('.install-banner')?.remove();installPrompt=null;
});
if('serviceWorker' in navigator&&window.isSecureContext){
 window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
}
