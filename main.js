'use strict';
$$('[data-icon]').forEach(el=>icon(el.getContext('2d'),el.dataset.icon));
$('#heightRange').addEventListener('input',e=>{playerHeight=clamp(Number(e.target.value)||155,135,175);$('#heightValue').textContent=playerHeight+' см';renderSetup()});
setupSchool();
renderSetup();
initArt();
