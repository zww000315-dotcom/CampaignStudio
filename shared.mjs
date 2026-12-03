export const pages=[
['Campaign Overview','项目背景与目标','这次 Campaign 要解决什么业务问题？',['项目背景','营销目标','资源与边界','成功的定义']],
['Consumer Insight','消费需求与市场机会','消费者为什么需要它，又为什么犹豫？',['消费场景','核心需求','消费障碍','机会假设']],
['Target Audience','目标人群分层','优先影响谁，如何触达并驱动行动？',['核心人群','拓展人群','触发场景','行动路径']],
['Communication Strategy','核心传播心智与 RTB','我们希望消费者记住什么，凭什么相信？',['核心心智','传播主张','RTB 支撑','转化引导']],
['Campaign Big Idea','核心创意概念','如何把策略变成可被记住和参与的创意？',['Big Idea','创意解释','传播表达','参与理由']],
['IMC Strategy','整合传播策略及平台分工','每个平台承担什么任务，如何形成闭环？',['种草触达','内容扩散','转化承接','资源与预算']],
['Content & KOL Matrix','内容及达人矩阵','谁说什么内容，推动哪一步消费者行动？',['内容任务','达人角色','交付与引导','筛选与衡量']],
['Creative Activation','核心营销玩法及参与机制','用户如何参与，品牌如何实际执行？',['吸引注意','参与机制','到店承接','执行保障']],
['Campaign Roadmap','传播节奏与时间安排','每个阶段做什么，依赖什么资源？',['预热阶段','引爆阶段','持续转化','复盘沉淀']],
['KPI & Risk Assessment','效果指标及风险预判','如何衡量效果，哪些风险需要提前处理？',['认知与互动','到店与转化','预算与监测','风险与预案']]
];
export const example=`品牌：MORI LAB，面向年轻都市消费者的新锐咖啡品牌。
产品：青提气泡美式。核心卖点：青提果香、咖啡与气泡口感融合，清爽、有新鲜感。售价：19.9元。
项目背景：夏季新品上市。营销目标：建立新品认知、提升社交媒体讨论度、吸引新客到店尝鲜。
目标人群：18—30岁年轻消费者。预算：30万元人民币。周期：4周。
主要平台：小红书、抖音。现有资源：品牌官方账号、线下门店及试饮资源。
传播要求：具有网感、趣味性及用户参与感。
以上均为虚构演示信息。`;
export const disclaimer='基于 Brief 的 AI 策略推演，未经市场数据验证';
export function boxes(i){
 if(i===8)return [0,1,2,3].map(n=>({x:52+n*295,y:238,w:279,h:340}));
 if(i===7||i===3)return [0,1,2,3].map(n=>({x:52+n*295,y:220+n*24,w:279,h:280}));

 return [0,1,2,3].map(n=>({x:52+(n%2)*600,y:214+Math.floor(n/2)*190,w:576,h:170}));
}
export function wrap(s,n){return String(s).split('\n').flatMap(line=>{const a=[];let t='',u=0;for(const c of line){let v=c.charCodeAt(0)>255?1:.55;if(u+v>n){a.push(t);t='';u=0}t+=c;u+=v}a.push(t);return a})}
export function scene(i,data){const p=pages[i],b=boxes(i);return {title:p[0],subtitle:data?.headline||p[1],question:p[2],blocks:b.map((r,n)=>({...r,label:data?.blocks[n].label||p[3][n],body:data?.blocks[n].body||'待填充 · 根据客户 Brief 明确内容'})),note:data?.assumptions||'待确认：品牌信息、市场依据、预算明细及执行资源。'};}

export function fitBody(b){let size=21,lines;while(size>=14){lines=wrap(b.body.replace(/\s+/g,' '),(b.w-40)/size);if(lines.length*size*1.28<=b.h-64)break;size--}return {size,lines,lineHeight:size*1.28}}
