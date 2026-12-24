import{c as v,r as E,d as y,s as L}from"./crypto.IEwIjfUq.js";const o=document.getElementById("gate-view"),r=document.getElementById("auth-boot"),c=document.getElementById("hub-view"),B=document.getElementById("gate-form"),n=document.getElementById("gate-password"),l=document.getElementById("gate-error"),h=document.getElementById("gate-submit"),b=document.getElementById("gate-status"),i=document.getElementById("btn-lock"),u=document.getElementById("link-usage"),I=c.dataset.baseUrl||"/research/";function s(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function w(e){const a=document.getElementById("hub-title"),d=document.getElementById("hub-subtitle"),m=document.getElementById("hub-projects");a&&(a.textContent=e.title),d&&(d.textContent=e.subtitle),m&&(m.innerHTML=e.projects.map(t=>{const f=t.status_tone==="emerald"?"pill-emerald":t.status_tone==="amber"?"pill-amber":"pill-blue";return`
              <div class="grid-2x2-cell hub-cell">
                <a class="hub-card-link" href="${s(t.href)}">
                  <div class="hub-card-top">
                    <div class="cell-head">
                      <span class="ds-section-label">${s(t.index)} · ${s(t.code)}</span>
                      <span class="pill-soft ${f}">${s(t.status)}</span>
                    </div>
                    <h2 class="hub-card-title">${s(t.title)}</h2>
                    <p class="hub-meta">${s(t.metrics)}</p>
                    <p class="hub-desc">${s(t.summary)}</p>
                  </div>
                  <div class="hub-cta-row">
                    <span>${s(t.cta)}</span>
                    <span class="hub-arrow" aria-hidden="true">→</span>
                  </div>
                </a>
              </div>
            `}).join(""))}async function p(e,a=!1){h.disabled=!0,b.textContent="解密中…",l.textContent="";try{const d=await y(`${I}data/manifest.enc`,"HUB1",e);L(e),r?.classList.add("hidden"),o.classList.add("hidden"),c.classList.remove("hidden"),i.classList.remove("hidden"),u?.classList.remove("hidden"),w(d)}catch(d){v(),r?.classList.add("hidden"),c.classList.add("hidden"),i.classList.add("hidden"),u?.classList.add("hidden"),o.classList.remove("hidden"),a?(l.textContent="已保存的访问密码已过期或变更，请重新输入",n.focus()):(l.textContent=d instanceof Error?d.message:"密码错误或数据损坏",n.select())}finally{h.disabled=!1,b.textContent=""}}B.addEventListener("submit",e=>{e.preventDefault();const a=n.value.trim();a&&p(a,!1)});i.addEventListener("click",()=>{v(),r?.classList.add("hidden"),c.classList.add("hidden"),i.classList.add("hidden"),u?.classList.add("hidden"),o.classList.remove("hidden"),n.value="",l.textContent="",n.focus()});const g=E();g&&p(g,!0);
