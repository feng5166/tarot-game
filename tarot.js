// ─── 塔罗牌数据 ────────────────────────────────────────────
const TAROT = [
  { id: 0, name: '愚者', symbol: '🃏', numeral: '0', keyword: '新开始 · 冒险 · 天真',
    upright: '一段新的旅程即将开启。放下顾虑，带着好奇心和勇气前行。宇宙正在为你打开一扇窗，相信直觉，拥抱未知。',
    reversed: '你可能过于鲁莽或犹豫不决。停下来审视自己的方向，是否在逃避什么？谨慎行事，但不要让恐惧困住你。' },
  { id: 1, name: '魔术师', symbol: '🎩', numeral: 'I', keyword: '创造力 · 意志 · 技能',
    upright: '你拥有实现目标所需的一切工具和能力。现在是采取行动的最佳时机，将想法转化为现实。你的创造力正处于巅峰。',
    reversed: '才华被浪费或误用。检查是否在欺骗自己或他人。重新审视你的计划，确保动机纯正。' },
  { id: 2, name: '女祭司', symbol: '🌙', numeral: 'II', keyword: '直觉 · 神秘 · 内在智慧',
    upright: '倾听内心的声音，答案就在你的潜意识中。这不是行动的时刻，而是静观和感知的时刻。相信你的直觉。',
    reversed: '你忽略了内心的声音，被表面的信息所迷惑。放慢脚步，重新与自己的内在智慧连接。' },
  { id: 3, name: '女皇', symbol: '👑', numeral: 'III', keyword: '丰盛 · 母性 · 自然',
    upright: '丰盛和创造力环绕着你。这是收获的季节，享受生活中的美好事物。关系中充满温暖和爱。',
    reversed: '过度依赖他人或忽视自我照顾。创造力受阻，需要重新找到与自然和内心的连接。' },
  { id: 4, name: '皇帝', symbol: '🏛️', numeral: 'IV', keyword: '权威 · 结构 · 稳定',
    upright: '建立秩序和结构的时候到了。承担责任，用理性和纪律来引导你的生活。你有能力成为领导者。',
    reversed: '过于控制或僵化。权力可能被滥用。学会灵活变通，不要让规则限制了你的成长。' },
  { id: 5, name: '教皇', symbol: '⛪', numeral: 'V', keyword: '传统 · 指导 · 信仰',
    upright: '寻求智者的指导或回归传统价值观。这是学习和精神成长的时期。加入一个志同道合的群体。',
    reversed: '盲目遵从或反叛权威。找到自己的精神道路，不要被教条束缚。独立思考很重要。' },
  { id: 6, name: '恋人', symbol: '💕', numeral: 'VI', keyword: '爱情 · 选择 · 和谐',
    upright: '一段重要的关系或选择摆在面前。跟随你的心，做出与你价值观一致的决定。爱与和谐正在靠近。',
    reversed: '关系中的不和谐或价值观冲突。避免做出冲动的决定，先理清自己真正想要什么。' },
  { id: 7, name: '战车', symbol: '⚔️', numeral: 'VII', keyword: '胜利 · 意志力 · 决心',
    upright: '凭借坚定的意志力，你将克服障碍。胜利就在前方，但需要你保持专注和自律。勇往直前！',
    reversed: '失去方向或缺乏自控。内在的冲突阻碍了前进。重新找到你的驱动力和目标。' },
  { id: 8, name: '力量', symbol: '🦁', numeral: 'VIII', keyword: '勇气 · 耐心 · 内在力量',
    upright: '真正的力量来自内心的平静和勇气。用温柔而坚定的方式面对挑战。你比你想象的更强大。',
    reversed: '自我怀疑或缺乏信心。不要用暴力解决问题，找到内心的平衡点。' },
  { id: 9, name: '隐士', symbol: '🏔️', numeral: 'IX', keyword: '独处 · 内省 · 智慧',
    upright: '退一步，给自己独处和反思的时间。答案不在外面的喧嚣中，而在内心的宁静里。',
    reversed: '过度孤立或逃避社交。是时候走出来，与世界重新连接了。' },
  { id: 10, name: '命运之轮', symbol: '🎡', numeral: 'X', keyword: '转变 · 命运 · 机遇',
    upright: '命运的齿轮正在转动，好运即将到来。拥抱变化，这是宇宙为你安排的转折点。',
    reversed: '遭遇逆境或感到失控。记住，轮子总会再转，困难是暂时的。' },
  { id: 11, name: '正义', symbol: '⚖️', numeral: 'XI', keyword: '公正 · 真相 · 因果',
    upright: '真相将会揭示，正义将会到来。做出公正的决定，承担责任。因果循环，善有善报。',
    reversed: '不公或不诚实。审视自己是否在逃避责任。寻求内心的平衡。' },
  { id: 12, name: '倒吊人', symbol: '🙃', numeral: 'XII', keyword: '牺牲 · 新视角 · 等待',
    upright: '换个角度看问题，放弃旧的观念。有时候放手反而是获得。耐心等待，转机会来。',
    reversed: '不必要的牺牲或固执己见。停止拖延，是时候做出改变了。' },
  { id: 13, name: '死神', symbol: '💀', numeral: 'XIII', keyword: '结束 · 转变 · 重生',
    upright: '不要害怕，这张牌代表旧事物的结束和新生的开始。放下过去，迎接蜕变。每个结束都是新的开始。',
    reversed: '抗拒必要的改变。执着于过去只会带来痛苦。学会放手，让生命自然流动。' },
  { id: 14, name: '节制', symbol: '🌈', numeral: 'XIV', keyword: '平衡 · 和谐 · 耐心',
    upright: '找到生活中的平衡点。不急不躁，以温和的方式整合不同的方面。和谐与治愈正在发生。',
    reversed: '失衡或过度。在某个方面走了极端。重新调整，找回中庸之道。' },
  { id: 15, name: '恶魔', symbol: '😈', numeral: 'XV', keyword: '诱惑 · 束缚 · 阴影',
    upright: '警惕物质世界的诱惑和不健康的依附。你被什么束缚了？认清自己的阴影面，才能获得自由。',
    reversed: '从束缚中解脱，打破不良习惯。你正在战胜自己的恶魔。' },
  { id: 16, name: '塔', symbol: '🗼', numeral: 'XVI', keyword: '突变 · 破坏 · 觉醒',
    upright: '剧变即将到来，旧有的结构将会崩塌。虽然过程痛苦，但这是为了建造更好的未来。在废墟中找到重生。',
    reversed: '逃避不可避免的改变。小心暗流涌动，做好准备应对冲击。' },
  { id: 17, name: '星星', symbol: '⭐', numeral: 'XVII', keyword: '希望 · 灵感 · 宁静',
    upright: '暴风雨后的宁静，希望之光正在照耀你。相信未来，保持信念。灵感和治愈的能量环绕着你。',
    reversed: '失去希望或信心。不要放弃，黎明前总是最黑暗的。重新点燃内心的星火。' },
  { id: 18, name: '月亮', symbol: '🌕', numeral: 'XVIII', keyword: '幻觉 · 恐惧 · 潜意识',
    upright: '事物并非表面看起来那样。注意潜意识传达的信息，面对内心的恐惧。在迷雾中找到真相。',
    reversed: '迷惑正在消散，真相逐渐浮出水面。克服内心的恐惧，走出阴影。' },
  { id: 19, name: '太阳', symbol: '☀️', numeral: 'XIX', keyword: '成功 · 快乐 · 活力',
    upright: '光明和快乐充满你的生活！一切都在好转，成功近在咫尺。享受生命的温暖，分享你的喜悦。',
    reversed: '快乐被暂时遮挡。不要失去乐观，阴云终将散去。寻找生活中的小确幸。' },
  { id: 20, name: '审判', symbol: '📯', numeral: 'XX', keyword: '觉醒 · 重生 · 召唤',
    upright: '灵魂的觉醒时刻到来。回顾过去，原谅自己和他人。一个更高层次的召唤正在等待你。',
    reversed: '自我否定或拒绝成长。不要逃避对过去的审视，接受才能前进。' },
  { id: 21, name: '世界', symbol: '🌍', numeral: 'XXI', keyword: '完成 · 圆满 · 成就',
    upright: '一个重要的人生阶段圆满完成！庆祝你的成就，你已经实现了一个完整的循环。新的世界正在展开。',
    reversed: '接近终点但尚未完成。不要半途而废，最后的努力将带来圆满。' }
];

// ─── 五牌阵位置 ──────────────────────────────────────────────
const POSITIONS = {
  1: ['指引'],
  3: ['过去', '现在', '未来'],
  5: ['现状', '挑战', '过去', '未来', '结果']
};

let mode = 1;
let drawn = false;

// ─── 星空背景 ──────────────────────────────────────────────
function createStars() {
  const container = document.getElementById('stars');
  for (let i = 0; i < 80; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    const size = Math.random() * 3 + 1;
    star.style.width = size + 'px';
    star.style.height = size + 'px';
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';
    star.style.setProperty('--dur', (Math.random() * 3 + 2) + 's');
    star.style.animationDelay = Math.random() * 5 + 's';
    container.appendChild(star);
  }
}

function setMode(m) {
  if (drawn) return;
  mode = m;
  document.querySelectorAll('.mode-btn').forEach(btn => {
    btn.classList.toggle('active', parseInt(btn.dataset.mode) === m);
  });
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function drawCards() {
  if (drawn) return;
  drawn = true;
  
  const drawBtn = document.getElementById('drawBtn');
  drawBtn.disabled = true;
  
  const shuffled = shuffle(TAROT);
  const selected = shuffled.slice(0, mode);
  const positions = POSITIONS[mode];
  
  const cardsArea = document.getElementById('cardsArea');
  cardsArea.innerHTML = '';
  
  selected.forEach((card, i) => {
    const isReversed = Math.random() < 0.3;
    const delay = i * 300;
    
    setTimeout(() => {
      const wrapper = document.createElement('div');
      wrapper.style.textAlign = 'center';
      
      const container = document.createElement('div');
      container.className = 'card-container';
      container.onclick = () => flipCard(container, card, isReversed, i, positions[i]);
      
      const cardEl = document.createElement('div');
      cardEl.className = 'card' + (isReversed ? ' reversed' : '');
      cardEl.dataset.index = i;
      
      const back = document.createElement('div');
      back.className = 'card-face card-back';
      back.innerHTML = '<div class="card-back-design">🔮</div>';
      
      const front = document.createElement('div');
      front.className = 'card-face card-front';
      front.innerHTML = `
        <div class="card-numeral">${card.numeral}</div>
        <div class="card-symbol">${card.symbol}</div>
        <div class="card-name">${card.name}</div>
        <div class="card-keyword">${card.keyword}</div>
        <div class="card-dir">${isReversed ? '逆位 ↓' : '正位 ↑'}</div>
      `;
      
      cardEl.appendChild(back);
      cardEl.appendChild(front);
      container.appendChild(cardEl);
      wrapper.appendChild(container);
      
      const label = document.createElement('div');
      label.className = 'position-label';
      label.textContent = positions[i];
      wrapper.appendChild(label);
      
      cardsArea.appendChild(wrapper);
      
      container.style.opacity = '0';
      container.style.transform = 'translateY(30px)';
      container.style.transition = 'all 0.5s ease';
      
      requestAnimationFrame(() => {
        container.style.opacity = '1';
        container.style.transform = 'translateY(0)';
      });
    }, delay);
  });
  
  document.getElementById('modeSelector').style.opacity = '0.5';
  document.getElementById('modeSelector').style.pointerEvents = 'none';
}

let flippedCount = 0;
let totalCards = 0;

function flipCard(container, card, isReversed, index, position) {
  const cardEl = container.querySelector('.card');
  if (cardEl.classList.contains('flipped')) return;
  
  cardEl.classList.add('flipped');
  
  if (totalCards === 0) totalCards = mode;
  flippedCount++;
  
  setTimeout(() => {
    showReading(card, isReversed, position, index);
    
    if (flippedCount === totalCards) {
      document.getElementById('resetBtn').style.display = 'inline-block';
    }
  }, 500);
}

function showReading(card, isReversed, position, index) {
  const readingArea = document.getElementById('readingArea');
  const reading = document.createElement('div');
  reading.className = 'reading-card';
  reading.style.animationDelay = '0.2s';
  
  const meaning = isReversed ? card.reversed : card.upright;
  
  reading.innerHTML = `
    <div class="reading-header">
      <div class="reading-symbol">${card.symbol}</div>
      <div>
        <div class="reading-title">${card.name}</div>
        <div class="reading-position">— ${position} —</div>
      </div>
      <div class="reading-direction">${isReversed ? '逆位 ↓' : '正位 ↑'}</div>
    </div>
    <div class="reading-meaning">${meaning}</div>
  `;
  
  readingArea.appendChild(reading);
  reading.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function resetGame() {
  drawn = false;
  flippedCount = 0;
  totalCards = 0;
  document.getElementById('cardsArea').innerHTML = '';
  document.getElementById('readingArea').innerHTML = '';
  document.getElementById('drawBtn').disabled = false;
  document.getElementById('resetBtn').style.display = 'none';
  document.getElementById('modeSelector').style.opacity = '1';
  document.getElementById('modeSelector').style.pointerEvents = 'auto';
}

createStars();
