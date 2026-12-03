import {pages,example,scene,wrap,fitBody,disclaimer} from './shared.mjs';
import {savedStrategy,savedProposal} from './saved-output.mjs';
const $=id=>document.getElementById(id),esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let tab='framework',index=0,proposal=null,timers=[],running=false;
const text=(s,x,y,size,color='#30332f',weight=400)=>`<text x="${x}" y="${y}" font-size="${size}" fill="${color}" font-weight="${weight}">${esc(s)}</text>`;
function render(){const generated=tab==='generator'&&proposal,v=scene(index,generated?proposal.slides[index]:null);$('deckSection').hidden=tab==='generator'&&!proposal;$('savedLabel').hidden=!generated;$('deckTitle').textContent=generated?proposal.campaignName:'一套完整提案，从清晰的结构开始。';$('deckDescription').textContent=generated?'预先保存的真实 AI 初稿 · 假设与执行条件仍需核实':'10 个关键命题，构成一条完整的营销逻辑。';$('previewLabel').textContent=generated?'PROPOSAL / SAVED AI OUTPUT':'FRAMEWORK / BLANK CANVAS';$('pageList').innerHTML=pages.map((p,i)=>`<button class="page-link ${i===index?'active':''}" data-index="${i}" aria-current="${i===index?'page':'false'}"><span class="num">${String(i+1).padStart(2,'0')}</span><span><strong>${p[0]}</strong><small>${p[1]}</small></span></button>`).join('');
let svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="'+esc(v.title)+'" font-family="PingFang SC, Microsoft YaHei, sans-serif"><rect width="1280" height="720" fill="#fcfaf6"/>';
svg+=text('CAMPAIGN STUDIO   /   PROPOSAL',52,48,15,'#d65037',600)+text(v.title,52,113,40,'#30332f',600)+text(v.subtitle,52,166,25);
v.blocks.forEach((b,n)=>{svg+=`<rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" fill="${index===4&&n===0?'#f7e9df':'#f3f0e9'}" stroke="#e1ded6"/>`+text(b.label,b.x+20,b.y+36,21,'#d65037',600);const f=fitBody(b);f.lines.forEach((line,j)=>svg+=text(line,b.x+20,b.y+55+f.size+j*f.lineHeight,f.size));});
wrap(v.note,82).forEach((line,j)=>svg+=text(line,52,631+j*18,14,'#73766e'));svg+=text('AI-generated concept · Recruitment Demo',52,697,12,'#73766e')+text(String(index+1).padStart(2,'0')+' / 10',1130,697,12,'#73766e')+'</svg>';$('slide').innerHTML=svg;$('question').textContent=v.question;$('pageNumber').textContent=`${index+1} / 10`;$('prev').disabled=index===0;$('next').disabled=index===9;}
function switchTab(t){tab=t;$('generator').hidden=t!=='generator';$('frameworkTab').classList.toggle('active',t==='framework');$('generatorTab').classList.toggle('active',t==='generator');index=0;render()}
$('frameworkTab').onclick=()=>switchTab('framework');$('generatorTab').onclick=()=>switchTab('generator');$('pageList').onclick=e=>{const b=e.target.closest('[data-index]');if(b){index=Number(b.dataset.index);render()}};$('prev').onclick=()=>{index--;render()};$('next').onclick=()=>{index++;render()};
function showStrategy(s){$('strategy').hidden=false;const dimensions=['目标匹配','品牌适配','传播潜力','转化潜力','执行可行'];$('strategy').innerHTML=`<div class="strategy-top"><h2>Strategy Intelligence</h2><span>${disclaimer}</span></div><div class="insights">${[['核心目标',s.objective],['传播命题',s.proposition],['消费者需求',s.needs],['消费障碍',s.barriers],['核心 / 拓展人群',s.coreAudience+' / '+s.growthAudience],['优先建立的心智',s.mindset]].map(([k,v])=>`<div class="insight"><b>${k}</b>${esc(v)}</div>`).join('')}</div><div class="table-wrap"><table><thead><tr><th>传播策略方向</th>${dimensions.map(d=>`<th>${d}</th>`).join('')}<th>判断依据</th></tr></thead><tbody>${s.directions.map((d,i)=>`<tr><td><b>${i===s.recommendedIndex?'推荐 · ':''}${esc(d.name)}</b><small>${esc(d.idea)}</small></td>${['goal','brand','reach','conversion','feasibility'].map(k=>`<td><span class="rating ${d.ratings[k]}">${d.ratings[k]}</span></td>`).join('')}<td>${esc(d.rationale)}</td></tr>`).join('')}</tbody></table></div><div class="recommended"><h3>推荐方向 · ${esc(s.directions[s.recommendedIndex].name)}</h3><div>${esc(s.reason)}</div><p><b>预期消费者反应：</b>${esc(s.reaction)}</p><p><b>潜在风险：</b>${esc(s.risk)}</p><small>假设 / 待确认：${esc(s.assumptions)}</small></div>`}

function log(message){const row=document.createElement('div');row.textContent='演示 · '+message;$('events').append(row);$('events').scrollTop=$('events').scrollHeight;}
function controls(active){running=active;$('generate').disabled=active;$('example').disabled=active;$('cancel').hidden=!active;}
function cancelTimers(){timers.forEach(clearTimeout);timers=[];controls(false);}
function reset(){cancelTimers();proposal=null;index=0;$('strategy').hidden=true;$('progress').hidden=true;$('error').hidden=true;$('events').replaceChildren();['step1','step2','step3'].forEach(id=>$(id).className='demo-step');$('generate').textContent='Generate Proposal · 演示';render();}
function later(ms,fn){timers.push(setTimeout(fn,ms));}
$('brief').value=example;
$('example').onclick=()=>{$('brief').focus();$('brief').scrollTop=0;};
$('clear').onclick=reset;
$('cancel').onclick=()=>{cancelTimers();$('phase').textContent='演示已停止 · 可重新播放';$('elapsed').textContent='流程模拟';log('已停止模拟展示，不涉及任何模型调用。');['step1','step2'].forEach(id=>$(id).classList.remove('active'));};
$('generate').onclick=()=>{
 if(running)return;reset();controls(true);$('progress').hidden=false;$('phase').textContent='Stage 01 · Strategy Intelligence';$('elapsed').textContent='流程模拟 · 非实时生成';$('step1').classList.add('active');log('读取固定 MORI LAB 示例 Brief');
 later(1400,()=>log('演示营销目标、消费需求与人群分析步骤'));
 later(2800,()=>log('演示三个策略方向的五维定性比较'));
 later(4300,()=>{showStrategy(savedStrategy);$('step1').className='demo-step done';$('step2').classList.add('active');$('phase').textContent='Stage 02 · Proposal Generation';log('已展示预存真实策略：推荐「第一口猜口感」');});
 later(6500,()=>log('演示结合推荐策略、预算及周期组织提案步骤'));
 later(8200,()=>log('准备展示预先保存的 10 页真实 AI 提案'));
 later(10000,()=>{proposal=savedProposal;index=0;render();controls(false);$('step2').className='demo-step done';$('step3').className='demo-step done';$('phase').textContent='演示完成 · 10 页预存真实 AI 提案已展示';$('elapsed').textContent='可重复体验';$('generate').textContent='重新播放演示';log('可浏览策略结果及全部提案页面；此展示版不提供下载。');});
};
render();
