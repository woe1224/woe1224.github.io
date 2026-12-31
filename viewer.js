const viewer = document.querySelector('dialog');
if (viewer && typeof viewer.showModal === 'function') {
  for (const link of document.querySelectorAll('.photo,.art,.award')) {
    link.addEventListener('click',e=>{
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      const img=viewer.querySelector('img');
      img.src=link.href;
      img.alt=link.querySelector('img').alt;
      viewer.querySelector('p').textContent=img.alt;
      viewer.showModal();
    });
  }
  viewer.addEventListener('click', e=>{
    if (e.target===viewer || e.target.closest('button')) viewer.close();
  });
}
const languageLink=document.querySelector('.lang');
languageLink.addEventListener('click',()=>{
  const section=['education','papers','awards'].find(id=>document.getElementById(id).getBoundingClientRect().top<=80);
  languageLink.hash=section||'';
});
