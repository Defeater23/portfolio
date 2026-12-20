const one = (selector, root = document) => root.querySelector(selector);
const nav = one('#nav');
const menu = one('.menu');
const header = one('.top');
const links = [...nav.querySelectorAll('a')];
const sections = links.map(link => one(link.hash));

function menuState(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
}
menu.addEventListener('click', () => menuState(!nav.classList.contains('open')));
document.addEventListener('click', e => {
  if (!menu.contains(e.target)) menuState(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    menuState(false);
    menu.focus();
  }
  if (e.key === 'Tab' && !e.shiftKey && e.target === menu && nav.classList.contains('open')) {
    e.preventDefault();
    links[0].focus();
  }
});
document.addEventListener('focusin', e => {
  if (!header.contains(e.target)) menuState(false);
});
function updateLocation() {
  header.classList.toggle('scrolled', scrollY > 8);
  const bottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 3;
  let current = sections.findLastIndex(section => section.getBoundingClientRect().top <= header.offsetHeight + 45);
  if(bottom) current = links.length - 1;
  links.forEach((link, i) => {
    if (i === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
addEventListener('scroll', updateLocation, {passive:true});
addEventListener('resize', () => {menuState(false); updateLocation();});
addEventListener('load', updateLocation);
updateLocation();

const projects = {
  astrix: {
    repo: 'Defeater23/Astrix',
    setup() {
      const slider = one('#amount');
      const allowed = one('#allowed');
      const update = () => {
        const amount = Number(slider.value);
        const label = (amount / 100).toFixed(2) + ' ETH';
        one('#amount-value').textContent = label;
        slider.setAttribute('aria-valuetext', label);
        one('#rule-result').textContent = !allowed.checked
          ? 'Blocked. The recipient isn’t approved.'
          : amount > 50 ? 'Blocked. This amount exceeds the 0.5 ETH limit.'
          : 'Allowed. The transfer meets both rules.';
      };
      slider.oninput = allowed.onchange = update;
      update();
    }
  },
  alligator: {
    repo: 'Defeater23/LaterAlligator',
    setup() {
      const slider = one('#attend');
      const goal = one('#target');
      const update = () => {
        const count = Number(slider.value);
        const target = Number(goal.value);
        const needed = Math.max(0, Math.ceil(48 * target / 100) - 29);
        const total = 29 + count;
        const percentage = (100 * total / 48).toFixed(1);
        one('#class-value').textContent = count + ' of 12';
        one('#target-value').textContent = target + '%';
        goal.setAttribute('aria-valuetext', target + '%');
        one('.meter span').style.width = percentage + '%';
        one('.meter b').style.left = target + '%';
        const note = needed > 12 ? 'Even with all 12 classes, the maximum is 85.4%.' :
          count < needed ? 'Below target. Attend at least ' + needed + ' of the 12 classes.' :
          total * 100 === 48 * target ? 'Exactly on target.' :
          needed === 0 ? 'Already above target.' :
          'Above target. You need at least ' + needed + ' of the 12 classes.';
        one('#attendance-result').textContent = percentage + '% attendance (' + total + '/48). ' + note;
      };
      slider.oninput = goal.oninput = update;
      update();
    }
  },
  emostar: {
    repo: 'ameya-workwork/emostar_pbl_3',
    setup() {
      const entries = [
        ['My code finally passed every test. I couldn’t stop smiling.', 'Joy'],
        ['I’m presenting our demo tomorrow and I’m nervous I’ll freeze.', 'Fear'],
        ['I expected an empty room, but every seat was taken!', 'Surprise'],
        ['We lost a whole afternoon of work when the laptop crashed. I’m so frustrated.', 'Anger'],
        ['Our last group meeting ended today. I’ll miss working with everyone.', 'Sadness']
      ];
      const choices = [...document.querySelectorAll('.days button')];
      const pick = index => {
        choices.forEach((b, i) => b.setAttribute('aria-pressed', i === index ? 'true' : 'false'));
        one('#entry-text').textContent = '“' + entries[index][0] + '”';
        one('#emotion').textContent = entries[index][1];
      };
      choices.forEach((b, i) => b.onclick = () => pick(i));
      pick(0);
    }
  }
};
const dialog = one('dialog');
const cards = [...document.querySelectorAll('[data-project]')];
let projectIndex = 0;
function showProject(index) {
  projectIndex = index;
  const button = cards[index];
  const id = button.dataset.project;
  one('#detail-title').textContent = button.firstChild.textContent;
  one('#detail-content').replaceChildren(document.getElementById(id).content.cloneNode(true));
  one('#source').href = 'https://github.com/' + projects[id].repo;
  projects[id].setup();
  if (!dialog.open) dialog.showModal();
  else one('.close').focus({preventScroll: true});
  dialog.scrollTop = 0;
}
cards.forEach((button, i) => button.onclick = () => showProject(i));
one('.next-project').onclick = () => showProject((projectIndex + 1) % cards.length);
one('.close').onclick = () => dialog.close();
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const box = dialog.getBoundingClientRect();
  if(event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
});

let resetCopy;
one('.copy').addEventListener('click', async () => {
  const email = one('.email');
  const status = one('#copy-status');
  const icon = one('.copy use');
  clearTimeout(resetCopy);
  let copied = false;
  try {await navigator.clipboard.writeText(email.textContent); copied = true;}
  catch {
    const range = document.createRange();
    range.selectNodeContents(email);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    try {copied = document.execCommand('copy');} catch {}
    if(copied) selection.removeAllRanges();
  }
  status.textContent = copied ? 'Email copied' : 'Email selected. Copy to clipboard.';
  icon.setAttribute('href', copied ? '#done' : '#copy');
  resetCopy = setTimeout(() => {
    status.textContent = '';
    icon.setAttribute('href','#copy');
  },2600);
});

// Remember a visitor's color choice only on their device.
const theme = one('.theme');
function setTheme(isDark) {
  document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
  theme.title = isDark ? 'Switch to light mode' : 'Switch to dark mode';
  theme.setAttribute('aria-label', theme.title);
  one('use', theme).setAttribute('href', isDark ? '#sun' : '#moon');
  one('meta[name=theme-color]').content = isDark ? '#1b1b1a' : '#faf9f5';
}
setTheme(document.documentElement.dataset.theme === 'dark');
theme.onclick = () => {
  setTheme(document.documentElement.dataset.theme !== 'dark');
  try { localStorage.setItem('portfolio-theme',document.documentElement.dataset.theme); } catch {}
};

// A small, local portfolio command interpreter. Only known topics return content.
const responses = {
  whoami:'Krrish Gupta, B.Tech CSE ’28 at Manipal University Jaipur. I write C++ for algorithms, Python for ML and APIs, and TypeScript for the web. You’ll find my code on GitHub as Defeater23.',
  campus:'I joined the IEEE GRSS student chapter leadership as Technical Head in 2025. In 2026 I became General Secretary. I’ve helped organise an AI expo and a guest lecture for students.',
  android:'My Android project is FitTrack. It’s a Kotlin workout tracker for logging exercises, sets, reps, and duration. The prototype uses XML layouts and SharedPreferences for local storage.',
  learning:'I’m studying cybersecurity and practising data structures and algorithms in C++. I’ve also completed 80 hours of Red Hat training and IBM’s Agentic AI Workshop.',
  projects:'Astrix controls AI agent spending. LaterAlligator forecasts attendance. EmoStar explores emotions in a journal. Try the examples in Selected projects.',
  skills:'My stack includes React, TypeScript, Python, FastAPI, Kotlin, and Solidity. Browse My toolbox to see where I use each one.',
  education:'B.Tech in Computer Science and Engineering, Manipal University Jaipur, 2024–28. CGPA 9.13/10. I scored 91% in Class XII (CBSE) and 97% in Class X (ICSE).',
  contact:'Email me at gkrrish31@gmail.com or visit github.com/Defeater23.',
  help:'Try whoami, campus, android, learning, education, projects, skills, or contact. Press the up key to recall a command. Type clear to reset.'
};
const historyPanel = one('#history');
const promptField = one('#prompt');
const commandLog = [];
let cursor = 0;
function runTopic(raw) {
  const topic = raw.toLowerCase().trim() || 'help';
  if (topic === 'clear') {historyPanel.replaceChildren(); promptField.value = ''; return;}
  const valid = Object.hasOwn(responses, topic);
  if (valid) {
    commandLog.push(topic);
    if(commandLog.length > 40) commandLog.shift();
  }
  cursor = commandLog.length;
  const item = document.createElement('div');
  const command = document.createElement('strong');
  const output = document.createElement('p');
  command.textContent = '$ ' + topic;
  output.textContent = valid ? responses[topic] : 'Unknown command. Type help to see the topics you can explore.';
  item.append(command, output);
  historyPanel.append(item);
  if (historyPanel.children.length > 25) historyPanel.firstElementChild.remove();
  historyPanel.scrollTop = historyPanel.scrollHeight;
  promptField.value = '';
}
one('.command').onsubmit = event => {event.preventDefault();runTopic(promptField.value);promptField.focus();};
one('.clear-term').onclick = () => {runTopic('clear');promptField.focus();};
one('.shortcuts').querySelectorAll('button').forEach(button => button.onclick = () => runTopic(button.textContent));
promptField.onkeydown = e => {
  if(e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
  e.preventDefault();
  cursor = Math.max(0,Math.min(commandLog.length,cursor + (e.key === 'ArrowUp' ? -1 : 1)));
  promptField.value = commandLog[cursor] || '';
};
runTopic('whoami');

const toolsByTopic = {
  'Languages':[
    ['C++','Data structures and algorithms','C++','blue'],
    ['Python','FastAPI services and ML models','Py','yellow'],
    ['TypeScript','Astrix and EmoStar interfaces','TS','blue'],
    ['Kotlin','Android development for FitTrack','Kt','purple'],
    ['Solidity','Smart accounts and spending rules','Sol','slate'],
    ['C','Core programming and memory','C','blue'],
    ['Java','Object-oriented programming basics','J','orange'],
    ['SQL','Relational queries and data modelling','SQL','slate']
  ],
  'Web & APIs':[
    ['React','Interactive project interfaces','Re','blue'],
    ['Node.js','Server-side JavaScript','JS','green'],
    ['FastAPI','Attendance prediction endpoints','Fa','green'],
    ['Express.js','Journal management APIs','Ex','slate'],
    ['HTML & CSS','Accessible, responsive pages','</>','orange'],
    ['Tailwind CSS','Utility-based styling','Tw','blue'],
    ['REST APIs','Connecting clients and services','API','purple'],
    ['Recharts','Visualising attendance trends','Rc','orange']
  ],
  'AI & data':[
    ['scikit-learn','Training a random forest classifier','sk','orange'],
    ['NumPy','Numerical arrays and calculations','Np','blue'],
    ['pandas','Preparing and analysing datasets','pd','purple'],
    ['Gemini API','Emotion classification in EmoStar','G','blue'],
    ['PostgreSQL','Journal entries and history','Pg','slate'],
    ['Random forest','Attendance risk classification','RF','green'],
    ['Prompt engineering','Structuring AI inputs and outputs','AI','yellow'],
    ['Agentic AI','Agents and multiagent systems','Aa','purple']
  ],
  'Android':[
    ['Android Studio','Building and testing FitTrack','AS','green'],
    ['Android SDK','Activities, fragments, and intents','SDK','blue'],
    ['Kotlin','Workout logging and app logic','Kt','purple'],
    ['XML','Layouts for Android screens','</>','orange'],
    ['SharedPreferences','Storing data on the device','SP','yellow'],
    ['Android Emulator','Testing device layouts and flows','AVD','slate']
  ],
  'Blockchain':[
    ['Ethereum','Account abstraction in Astrix','Eth','purple'],
    ['Solidity','Spending limits and allowlists','Sol','slate'],
    ['Foundry','44 passing policy tests','Fn','orange'],
    ['wagmi','Smart account interfaces in React','W','blue'],
    ['ERC-7579','Modular account hooks','EIP','yellow'],
    ['Anvil','Local Ethereum development','An','green']
  ],
  'Dev tools':[
    ['Git','Version control and branching','Git','orange'],
    ['GitHub','Source code and collaboration','GH','slate'],
    ['Linux','Command line and system administration','~$','yellow'],
    ['VS Code','Editing and debugging code','VS','blue'],
    ['Android Studio','Kotlin and Android development','AS','green'],
    ['Vite','Frontend development server','Vi','purple']
  ]
};
const filters = one('.filters');
const panel = one('#tool-list');
const categories = Object.keys(toolsByTopic);
const tabs = categories.map((label,i) => {
  const tab=document.createElement('button');
  tab.id = 'category-' + i;
  tab.setAttribute('role','tab');
  tab.setAttribute('aria-controls','tool-list');
  tab.textContent = label;
  tab.onclick=() => showTools(i);
  filters.append(tab);
  return tab;
});
function showTools(index) {
  tabs.forEach((tab,i) => {
    tab.tabIndex = i === index ? 0 : -1;
    tab.setAttribute('aria-selected', String(i === index));
  });
  panel.setAttribute('aria-labelledby',tabs[index].id);
  const list=toolsByTopic[categories[index]].map(([tool,use,code,color]) => {
    const item=document.createElement('li');
    const name=document.createElement('strong');
    const info=document.createElement('span');
    const badge=document.createElement('b');
    badge.setAttribute('aria-hidden','true');
    badge.textContent=code;
    badge.className='badge ' + color;
    name.textContent=tool;
    info.textContent=use;
    item.append(badge,name,info);
    return item;
  });
  panel.replaceChildren(...list);
}
filters.onkeydown = e => {
  const i = tabs.indexOf(e.target);
  const keys = {ArrowRight:(i+1)%tabs.length,ArrowLeft:(i+tabs.length-1)%tabs.length,Home:0,End:tabs.length-1};
  if(!Object.hasOwn(keys,e.key)) return;
  e.preventDefault();
  tabs[keys[e.key]].focus();
  showTools(keys[e.key]);
};
showTools(0);
