const fs = require('fs');
const path = require('path');

const dir = 'C:/Users/Rankviz/.gemini/antigravity/scratch/nsse-sms';

const emojiMap = {
  '👑': 'admin_panel_settings',
  '🏫': 'school',
  '📐': 'square_foot',
  '💰': 'account_balance_wallet',
  '📝': 'edit_document',
  '🎒': 'backpack',
  '👤': 'person',
  '🔒': 'lock',
  '👁️': 'visibility',
  '🙈': 'visibility_off',
  '💡': 'lightbulb',
  '⚠️': 'warning',
  '✅': 'check_circle',
  '🛡️': 'security',
  '📊': 'bar_chart',
  '🧾': 'receipt_long',
  '📋': 'content_paste',
  '🏠': 'home',
  '📚': 'menu_book',
  '👩‍🏫': 'co_present',
  '⚙️': 'settings',
  '🔔': 'notifications',
  '📈': 'trending_up',
  '🎯': 'track_changes',
  '💾': 'save',
  '✕': 'close',
  '✏️': 'edit',
  '📤': 'upload',
  '🖨️': 'print',
  '🌱': 'eco',
  '📖': 'import_contacts',
  '🎓': 'school',
  '🏆': 'emoji_events',
  '📅': 'calendar_month',
  '📓': 'book',
  '❌': 'cancel',
  '⏳': 'hourglass_empty',
  '💸': 'payments',
  '👋': 'waving_hand',
  '🟢': 'radio_button_checked',
  '📛': 'badge',
  '📨': 'send',
  '📜': 'history',
  'ℹ️': 'info'
};

function replaceEmojis(content) {
  let newContent = content;
  for (const [emoji, icon] of Object.entries(emojiMap)) {
    const regex = new RegExp(emoji, 'g');
    newContent = newContent.replace(regex, `<span class="material-symbols-outlined" style="font-size: inherit; vertical-align: middle;">${icon}</span>`);
  }
  return newContent;
}

// 1. Process HTML files
['index.html', 'admin.html', 'teacher.html', 'student.html'].forEach(file => {
  const p = path.join(dir, file);
  if (!fs.existsSync(p)) return;
  let content = fs.readFileSync(p, 'utf8');
  
  if (!content.includes('Material+Symbols+Outlined')) {
    content = content.replace('</head>', `  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0" />\n</head>`);
  }
  
  content = replaceEmojis(content);
  
  // Fix specific JS logic replacements in HTML files
  if (file === 'index.html') {
    content = content.replace(
      /eye\.textContent = inp\.type === 'password' \? '.*' : '.*';/g,
      `eye.innerHTML = inp.type === 'password' ? '<span class="material-symbols-outlined" style="font-size: inherit; vertical-align: middle;">visibility</span>' : '<span class="material-symbols-outlined" style="font-size: inherit; vertical-align: middle;">visibility_off</span>';`
    );
  }
  if (file === 'admin.html') {
    content = content.replace(/btn\.textContent = '.* Approved';/g, `btn.innerHTML = '<span class="material-symbols-outlined" style="font-size: inherit; vertical-align: middle;">check_circle</span> Approved';`);
    content = content.replace(/this\.textContent='.* Done';/g, `this.innerHTML='<span class="material-symbols-outlined" style="font-size: inherit; vertical-align: middle;">check_circle</span> Done';`);
  }
  
  fs.writeFileSync(p, content);
});

// 2. Process JS files
['js/data.js', 'js/voucher.js'].forEach(file => {
  const p = path.join(dir, file);
  if (!fs.existsSync(p)) return;
  let content = fs.readFileSync(p, 'utf8');
  content = replaceEmojis(content);
  fs.writeFileSync(p, content);
});

console.log("Emojis replaced successfully.");
