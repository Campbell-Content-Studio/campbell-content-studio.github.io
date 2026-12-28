// Email sign-up boxes. Each form posts to its own Kit form, which emails only that one download.
document.addEventListener("submit",async ev=>{
  const f=ev.target.closest("form[data-kit]");if(!f)return;ev.preventDefault();
  const b=f.querySelector("button"),m=f.querySelector("[role=status]");
  b.disabled=true;m.textContent="";
  try{
    const r=await fetch(f.action,{method:"POST",headers:{Accept:"application/json"},body:new FormData(f)}),d=await r.json();
    if(d.status==="quarantined"&&/^https:\/\/([a-z0-9-]+\.)*kit\.com\//.test(d.url||"")){location.href=d.url;return}
    if(!r.ok||d.status!=="success")throw 0;
    f.classList.add("sent");m.textContent=f.dataset.ok;
  }catch{m.textContent=f.dataset.err}
  b.disabled=false;
});
