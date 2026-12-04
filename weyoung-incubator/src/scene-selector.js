export const activeScene=new URLSearchParams(location.search).get('scene')==='incubator'?'incubator':'laboratory';

export function setupSceneSelector() {
  const control=document.getElementById('scene-select');control.value=activeScene;
  control.addEventListener('change',()=>{
    const url=new URL(location.href);
    if(control.value==='incubator')url.searchParams.set('scene','incubator');else url.searchParams.delete('scene');
    location.assign(url.href);
  });
  document.title=`WEYOUNG — ${activeScene==='incubator'?'Incubator':'Laboratory'} Studio`;
}
