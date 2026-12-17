/* 1&2月圈选演示。只用当前选区与所在列的表头，模拟候选任务排序。 */
(function () {
  const name = '12月销售订单明细.xlsx';
  const header = ['订单号','区域','渠道','销量','单价','销售额','下单日期','客户名称','商品规格','英文备注','折扣率','出库序号','折后金额'];
  const rows = [
    ['华东','直营',18,129,'12-01','青禾书店','台灯|白|S','Ship today','5%'],
    ['华南','电商',24,89,'12/02','木棉文创','书架|灰|M','Gift wrap','0.08'],
    ['华北','经销',35,59,'12月3日','北辰商贸','靠垫|蓝|L','Call first','10%'],
    ['华东','电商',16,129,'12-04',' 青禾书店 ','台灯|黑|S','Send invoice','5.00%'],
    ['西南','直营',12,199,'12/05','山屿家居','边桌|白|M','No rush','0.12'],
    ['华南','经销',42,59,'12-06','木棉文创','靠垫|灰|M','Ship today','8%'],
    ['华东','直营',10,199,'12月7日','云栖生活','边桌|黑|L','Gift wrap','5%'],
    ['华北','电商',28,89,'12/08','北辰商贸','书架|白|S','Call first','0.1'],
    ['西南','经销',15,129,'12-09','山屿家居','台灯|蓝|M','Check stock','12%'],
    ['华南','直营',20,89,'12-10','青禾书店','书架|灰|L','Send invoice','8%'],
    ['华北','经销',14,199,'12/11','北辰商贸','边桌|白|S','No rush','10.00%'],
    ['华东','电商',32,59,'12月12日','云栖生活','靠垫|蓝|S','Ship today','0.05']
  ].map(([region,channel,qty,price,date,client,sku,note,rate],i)=>{
    const total=qty*price, r=i+2;
    return [String(26012001+i),region,channel,String(qty),String(price),
      [total.toLocaleString('en-US'),total.toFixed(2),'¥'+total][i%3],
      '2026'+(date.includes('月')?'年':date[2])+date,client,sku,note,rate,
      i<3?String(101+i):'',i<3?'=D'+r+'*E'+r+'*(1-K'+r+')':''];
  });
  rows.push([],[],['退货单号','订单号','退货日期','退货数量','退款金额','退货原因']);
  window.MOCK_SEED.etFiles[name]={header,rows};
  window.MOCK_FILES.unshift({name,type:'et',location:'本地',creator:'我',modified:'今天',size:'12 KB'});

  function dateKey(v) {
    const m=v.match(/^(\d{4})[-年/](\d{1,2})[-月/](\d{1,2})日?$/);
    if(!m) return '';
    const d=new Date(+m[1],+m[2]-1,+m[3]);
    return d.getMonth()===+m[2]-1 && d.getDate()===+m[3] ?
      [m[1],m[2].padStart(2,'0'),m[3].padStart(2,'0')].join('-'):'';
  }
  const numeric=v=>/^[+-]?(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d+)?$/.test(v);
  const number=v=>Number(v.replace(/,/g,''));
  const identifier=h=>/编号|订单号|单号|手机|电话|邮编|证件|编码|身份证|工号|ID/i.test(h);
  const unique=a=>new Set(a).size;
  // 路由随候选任务传递，不从用户输入或提示词猜测。
  const formula = new Set(['汇总销量','求和','平均单价','平均值','计算均值','汇总金额','填充公式','分类计数','按日汇总']);
  const format = new Set(['高于均值','标记高低价','标记极值','标记异常','标记重复','标记空白']);
  const translate = new Set(['翻译中文','双语对照']);
  const service = label => formula.has(label) ? 'formula' : format.has(label) ? 'format' : translate.has(label) ? 'translate' : 'input';
  const task=(label,prompt,actions)=>({label,prompt,service:service(label),subs:actions?.map(([label,prompt])=>({label,prompt}))});
  const create=task('新建表格','在选区新建【用途】表格');
  const style=task('美化表格','统一表头、边框和列宽');
  const textTasks=[task('批量修改','批量替换【指定内容】'),task('删除清理','清理多余空格和空行'),task('填充录入','按【规则】填入缺失内容')];

  function recommend(doc,ctx,fallback) {
    const {r1,c1,r2,c2}=ctx.range;
    const get=(r,c)=>String(doc.cells[String.fromCharCode(65+c)+r]??'');
    const cols=Array.from({length:c2-c1+1},(_,i)=>c1+i);
    const data=Array.from({length:r2-r1+1},(_,i)=>cols.map(c=>get(r1+i,c)));
    const wholeRow=c1===0 && c2===23, wholeCol=r1===1 && r2===100;
    if(wholeRow && wholeCol) return [style,task('对比分析','对比各分类的关键指标'),task('数据汇总','汇总各分类的数值指标')];
    // 跳过底部只有表头、没有明细的第二块模板。
    if(wholeCol && data.length>1) {
      const next=data.findIndex((row,i)=>i>0 && doc.marks[r1+i]==='header');
      if(next>0 && !data.slice(next+1).flat().some(Boolean)) data.splice(next);
    }
    if(wholeCol) while(data.length && !data.at(-1).some(Boolean)) data.pop();
    if(wholeRow) while(cols.length && !data.some(row=>row.at(-1))) {cols.pop(); data.forEach(row=>row.pop());}
    const single=cols.length===1;
    const top=doc.marks[r1]==='header';
    const heading=top?data.shift()||[]:null;
    const titles=cols.map((c,i)=>{
      if(heading) return heading[i];
      for(let r=r1-1;r>=1;r--) if(doc.marks[r]==='header') return get(r,c);
      return '';
    });
    if(heading && heading.some(Boolean) && !data.length && cols.some(c=>get(r1+1,c))) {
      return [task('突出表头','加粗表头并添加底色'),task('开启筛选','为表头添加筛选按钮'),task('冻结表头','滚动时固定表头')];
    }
    if(!data.flat().some(Boolean)){
      if(!titles.some(Boolean)) return [create,style];
      if(top && titles.some(Boolean)) return [task('填表明细','按表头补充【条数】条明细'),create,style];
      if(r1>1 && doc.marks[r1-1]==='header' && titles.some(Boolean)) return [task('填表明细','根据上方表头填入明细'),style];
      if(cols.some(c=>get(r1-1,c)||get(r2+1,c)) || (single && get(r1,c1-1) && get(r1,c1+1))) return [task('填充录入','按上方示例补全选区'),style];
      return [create,style];
    }
    if(data.some((row,i)=>doc.marks[r1+i+(top?1:0)]==='header')) return fallback;
    const values=data.flat().map(v=>v.trim());
    const h=titles[0]||'数据';
    const ids=titles.some(identifier)||values.some(v=>/^0\d+$|^1\d{10}$|^\d{17}[\dX]$/.test(v));
    const raw=data.flat(), nonempty=values.filter(Boolean);
    if(single && nonempty.length>=2 && nonempty.length<values.length && values.slice(nonempty.length).every(v=>!v)){
      const pattern=v=>v.replace(/([A-Z]+)\d+/g,'$1#');
      if(nonempty.every(v=>v.startsWith('=')) && unique(nonempty.map(pattern))===1)
        return [task('填充公式','向下填充'+h+'公式'),task('检查引用','检查公式的相对引用'),task('标记空白','标出未计算的行')];
      const seq=nonempty.map(v=>dateKey(v)?Date.parse(dateKey(v)):numeric(v)?number(v):NaN);
      if(!ids && seq.every((v,i)=>i===0||v-seq[i-1]===seq[1]-seq[0]))
        return [task('续填序列','按规律续填'+h),task('复制末值','用最后一个值填满空格'),task('标记空白','标出待填单元格')];
    }
    const money=single && /金额|销售额|单价|价格/.test(h);
    const mixedMoney=money && unique(nonempty.map(v=>[v[0]?.match(/[¥￥]/)?.[0],v.includes(','),v.split('.')[1]?.length].join()))>1;
    if(!ids && !mixedMoney && values.length>=2 && values.every(numeric) && !titles.some(t=>/率|占比/.test(t))){
      // 提示词仍指向原服务。计算值在独立的结果区提供。
      if(single && /单价|价格/.test(h)) return [
        task('平均单价','计算平均'+h),
        task('标记高低价','标出最高价和最低价'),
        task('价格分布',doc.orderDemo?'按价格区间统计订单数':'按价格区间统计数量')
      ];
      if(single && h==='销量') return [
        task('汇总销量','计算所选订单的总销量'),
        task('高于均值','标出销量高于平均值的订单'),
        task('销量排序','按销量从高到低排序')
      ];
      if(!single) return [
        task('求和',data.length===1?'计算所选数值的合计':'分别计算每列的合计'),
        task('平均值',data.length===1?'计算所选数值的平均值':'分别计算每列的平均值'),
        task('标记极值',data.length===1?'标出最大值和最小值':'标出每列的最大值和最小值')
      ];
      const field=titles[0]||'所选数值';
      return [task('求和','计算'+field+'的合计'),task('平均值','计算'+field+'的平均值'),task('标记异常','标出异常偏高或偏低的数值')];
    }
    if(values.length>=2 && values.every(dateKey)){
      const tasks=[task('按日汇总','按日期统计记录数'),task('日期排序','按日期从早到晚排序'),task('提取月份','提取日期中的年月')];
      if(unique(values.map(v=>v.replace(/\d/g,'#')))>1) tasks.unshift(task('统一日期','统一为 YYYY-MM-DD 格式'));
      return tasks.slice(0,3);
    }
    if(values.length>=2 && values.every(v=>/^[a-z]+(?:[ ,'-]+[a-z]+)+[.!?]?$/i.test(v)))
      return [task('翻译中文','将英文备注翻译成中文'),task('双语对照','生成中英文对照列'),task('提取要求','提取每条备注的处理要求')];
    if(single && values.every(v=>v.startsWith('='))) return [
      task('检查引用','检查公式引用是否一致'),task('解释公式','解释'+h+'的计算逻辑'),task('转为数值','将公式结果粘贴为数值')
    ];
    if(!single){
      const dim=titles.find(t=>/区域|渠道|品类|部门|客户|地区/.test(t));
      const metric=['销售额','金额','销量','数量','单价'].find(t=>titles.includes(t)&&data.some(row=>numeric(row[titles.indexOf(t)].replace(/[¥￥]/g,''))));
      if(dim && metric) {
        const second=titles.find(t=>t!==dim && /区域|渠道|品类|部门|地区/.test(t));
        return [
          task('分类汇总','按'+dim+'汇总'+metric,[['合计','按'+dim+'汇总'+metric+'，并添加合计行'],['占比','计算各'+dim+metric+'占总额的比例']]),
          task('占比分析','计算各'+(second||dim)+metric+'占比'),
          task('降序排列','按'+metric+'从高到低排序')
        ];
      }
      if(data.some(row=>row.every(v=>!v))) return [task('删除空行','删除选区内的整行空白'),...fallback.slice(0,2)];
      if(titles.every(Boolean) && data.length>=2) return [style,task('调整列宽','按内容自动调整列宽'),task('突出表头','突出表头并设置隔行底色')];
      return fallback;
    }
    const out=[];
    const add=(label,prompt)=>out.push(task(label,prompt));
    const repeated=unique(nonempty)<nonempty.length;
    if(raw.some(v=>v!==v.trim())) add('清理空格','去除'+h+'首尾空格');
    if(values.includes('')) add('标记空白','标记缺失的'+h);
    if(ids){
      if(repeated) add('标记重复','标出重复的'+h);
      add('检查编号','检查'+h+'位数是否一致');
      add('转为文本','将'+h+'保留为文本');
      add('查找缺号','检查'+h+'是否有断号');
    } else if(/金额|销售额|单价|价格/.test(h) && nonempty.every(v=>numeric(v.replace(/^[¥￥]/,'')))){
      if(mixedMoney) add('统一金额','统一千分位并保留两位小数');
      add('转为数值','去掉货币符号并转成数值');
      add('汇总金额','转换为数值后汇总'+h);
      add('降序排列','按'+h+'从高到低排序');
    } else if(/率|占比/.test(h) && nonempty.every(v=>/^\d+(\.\d+)?%?$/.test(v))){
      if(unique(nonempty.map(v=>v.includes('%')?'%'+(v.split('.')[1]?.length||0):'decimal'))>1) add('统一比例','统一为两位小数的百分比');
      add('计算均值','计算平均'+h);
      add('筛选比例','筛选'+h+'超过【比例】的行');
      add('排序','按'+h+'降序排列');
    } else {
      const sep=['|','/','-','，',','].find(d=>values.every(v=>v.includes(d)) && unique(values.map(v=>v.split(d).length))===1);
      if(sep){
        add('分列','按“'+sep+'”拆成'+values[0].split(sep).length+'列');
        add('提取首段',h==='商品规格'?'提取商品名称':'提取第一个分隔符前的内容');
        add('提取末段',h==='商品规格'?'提取颜色和尺码':'提取最后一个分隔符后的内容');
      }
      if(repeated && !/区域|渠道/.test(h)) add('标记重复','标出重复的'+h);
      if(repeated) {
        add('分类计数',h==='客户名称'?'统计每位客户的订单数':/区域|渠道/.test(h)?'统计各'+h+'的订单数':'统计各'+h+'的出现次数');
        add('去重清单','生成'+h+'去重清单');
      }
      if(titles[0] && nonempty.every(v=>!numeric(v))) add('筛选','按'+h+'筛选记录');
      if(!out.length && nonempty.some(numeric)) return fallback;
    }
    return [...out,...textTasks].slice(0,3);
  }
  // 1 月方案的二级问题可单独发送。菜单展示的句子与回填内容一致。
  const followUps={
    汇总销量:['按区域汇总销量','按渠道汇总销量','按天汇总销量'],
    高于均值:['高亮销量高于平均值的订单','筛选出销量高于平均值的订单','统计销量高于平均值的订单占比'],
    销量排序:['找出销量最高的 10 笔订单','在各区域内按销量降序排列','在各渠道内按销量降序排列'],
    平均单价:['按区域计算平均单价','按渠道计算平均单价','按销量计算加权平均单价'],
    标记高低价:['分别用红色和绿色标出最高价和最低价','标出单价最高的 3 笔订单','标出单价最低的 3 笔订单'],
    价格分布:['每 50 元为一档统计订单数','统计各价格区间的订单占比','用柱形图展示单价分布'],
    求和:['在每列底部添加合计行','只对筛选后可见的数值求和','忽略错误值后求和'],
    平均值:['分别计算各列的平均值','忽略零值后计算平均值','只计算可见单元格的平均值'],
    标记极值:['高亮每列的最大值','高亮每列的最小值','分别标出每列最高和最低的 3 个值'],
    标记异常:['标出明显高于平均值的数值','标出负数和零值','标出超出【下限】至【上限】的数值'],
    统一金额:['金额统一保留两位小数','金额统一添加千分位分隔符','金额统一显示为人民币格式'],
    转为数值:['将文本数字转成可计算的数值','去掉货币符号和千分位后转为数值','将公式替换为当前计算结果'],
    汇总金额:['按区域汇总销售额','按渠道汇总销售额','按月份汇总销售额'],
    统一比例:['统一显示为整数百分比','百分比保留一位小数','将小数和百分比统一为两位小数的百分比'],
    计算均值:['按区域计算平均折扣率','按渠道计算平均折扣率','剔除零值后计算平均折扣率'],
    筛选比例:['筛选折扣率超过 10% 的订单','筛选折扣率在 5% 到 10% 之间的订单','找出没有折扣的订单'],
    排序:['按折扣率从高到低排序','按折扣率从低到高排序','按区域分组后按折扣率降序排列'],
    统一日期:['统一为年-月-日格式','统一为中文年月日格式','将文本日期转换为可计算的日期'],
    按日汇总:['按天统计订单数','按天汇总销量','对比每天的销售额与前一天的差额'],
    日期排序:['按下单时间从新到旧排列','按下单时间从早到晚排列','先按区域分组，再按日期降序排列'],
    提取月份:['在新列提取下单年月','提取月份并显示为两位数字','根据下单日期生成季度列'],
    翻译中文:['在右侧新列生成中文译文','将英文备注译成简短的中文指令','翻译成中文并保留专有名词原文'],
    双语对照:['将英文和中文分列显示','在同一单元格内分行显示中英文','生成去重的中英文备注对照表'],
    提取要求:['提取每笔订单的发货时间要求','提取包装和赠品要求','将备注中的特殊要求分类汇总'],
    检查编号:['找出位数与其他订单号不同的记录','检查订单号中是否混有非数字字符','检查订单号是否有重复或缺失'],
    转为文本:['把订单号转为文本并保留前导零','将订单号补齐为【位数】位文本','在新列生成文本格式的订单号'],
    查找缺号:['列出缺失的订单号','标出订单号不连续的位置','统计缺失的订单号数量'],
    标记重复:['标出所有重复项','保留首次出现的值，标出后续重复项','在旁边列出每个重复项的出现次数'],
    标记空白:['高亮空白单元格','筛选出含空白单元格的行','统计每列的空白单元格数量'],
    清理空格:['去除首尾空格','将连续空格合并为一个','清理空格后找出重复项'],
    分列:['按分隔符拆分到右侧新列','分列后清除每段首尾空格','将商品规格拆成名称、颜色和尺码'],
    提取首段:['在新列提取第一段内容','提取第一段内容并去重','按第一段内容分组计数'],
    提取末段:['在新列提取最后一段内容','将颜色和尺码拆为两列','按尺码统计订单数'],
    填充公式:['按上方公式填满空白行','填充公式并保留绝对引用','填充公式后标出计算错误的行'],
    检查引用:['检查相邻行的公式引用是否连续','找出引用空白单元格的公式','列出包含无效引用的公式'],
    解释公式:['逐步解释公式的计算过程','说明公式引用了哪些列','用第一行数据举例说明计算过程'],
    续填序列:['按现有步长续填空白行','从最后一个编号起依次加 1','检查已有序号的缺口后再续填'],
    复制末值:['用上方最近的值填补空白','只填充末尾连续的空白行','仅对可见行复制最后一个值'],
    新建表格:['新建销售订单明细表','新建客户信息登记表','新建退货记录表'],
    填表明细:['按表头生成 5 条示例记录','按上方样例补齐空白字段','按表头生成【条数】条退货明细'],
    突出表头:['表头加粗并居中','表头设置深色底和白字','为表头添加底部边框'],
    开启筛选:['给所有表头添加筛选按钮','筛选出含空白值的记录','按【字段】筛选指定内容'],
    冻结表头:['冻结首行','冻结表头和第一列','冻结表头上方的标题及表头行'],
    美化表格:['统一表头底色和字体','为明细设置隔行底色','调整列宽和边框以适合打印'],
    调整列宽:['按每列最长内容调整列宽','统一所选列的宽度','限制列宽并让长文本自动换行'],
    删除空行:['删除整行都为空的记录','清除只有空格的空行','保留分组间的空行，删除多余空行'],
    批量修改:['批量替换【原内容】为【新内容】','批量添加统一前缀','按对照表统一名称'],
    删除清理:['清理首尾空格和换行符','删除完全重复的记录','删除整行为空的记录'],
    填充录入:['用上方内容填充空白','按已有规律补齐缺失内容','将空白单元格统一填为【指定值】'],
    对比分析:['对比各区域的销售额','对比不同渠道的订单量','比较各月份的销量变化'],
    数据汇总:['按区域汇总销量和销售额','按渠道统计订单数','按月份汇总销售额并计算占比']
  };
  function withFollowUps(item) {
    const q=item.prompt || item.label;
    let prompts=followUps[item.label];
    switch(item.label){
      case '分类计数': prompts=[q+'，按次数降序排列',q+'，并计算各自占比',q+'，用条形图展示']; break;
      case '去重清单': prompts=[q+'，保留原顺序',q+'，并统计出现次数',q+'，排除空白项']; break;
      case '分类汇总': prompts=[...item.subs.map(s=>s.prompt),q+'，并生成柱形图']; break;
      case '占比分析': prompts=[q+'，保留两位小数',q+'，按占比降序排列',q+'，并生成饼图']; break;
      case '筛选': prompts=[q+'，只保留【指定值】',q+'，排除空白项',q+'，找出仅出现一次的值']; break;
      case '降序排列': prompts=[q+'，只保留前 10 条',q+'，将空值放在最后',q+'，并新增排名列']; break;
    }
    if(!prompts) return item;
    return {...item,subs:prompts.map(prompt=>({label:prompt,prompt}))};
  }
  window.RangeDemo={name,recommend,dateKey,withFollowUps};
})();
