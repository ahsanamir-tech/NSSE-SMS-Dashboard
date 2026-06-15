import os

dir_path = r"C:\Users\Rankviz\.gemini\antigravity\scratch\nsse-sms"
emoji_map = {
  '👑': 'admin_panel_settings', '🏫': 'school', '📐': 'square_foot', '💰': 'account_balance_wallet',
  '📝': 'edit_document', '🎒': 'backpack', '👤': 'person', '🔒': 'lock', '👁️': 'visibility',
  '🙈': 'visibility_off', '💡': 'lightbulb', '⚠️': 'warning', '✅': 'check_circle', '🛡️': 'security',
  '📊': 'bar_chart', '🧾': 'receipt_long', '📋': 'content_paste', '🏠': 'home', '📚': 'menu_book',
  '👩‍🏫': 'co_present', '⚙️': 'settings', '🔔': 'notifications', '📈': 'trending_up', '🎯': 'track_changes',
  '💾': 'save', '✕': 'close', '✏️': 'edit', '📤': 'upload', '🖨️': 'print', '🌱': 'eco', '📖': 'import_contacts',
  '🎓': 'school', '🏆': 'emoji_events', '📅': 'calendar_month', '📓': 'book', '❌': 'cancel',
  '⏳': 'hourglass_empty', '💸': 'payments', '👋': 'waving_hand', '🟢': 'radio_button_checked',
  '📛': 'badge', '📨': 'send', '📜': 'history', 'ℹ️': 'info'
}

files = ['index.html', 'admin.html', 'teacher.html', 'student.html', 'js/data.js', 'js/voucher.js']

for file in files:
    file_path = os.path.join(dir_path, file)
    if os.path.exists(file_path):
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()

        if file.endswith('.html') and 'Material+Symbols+Outlined' not in content:
            content = content.replace('</head>', '  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0" />\n</head>')

        for emoji, icon in emoji_map.items():
            span = f'<span class="material-symbols-outlined" style="font-size: inherit; vertical-align: middle;">{icon}</span>'
            content = content.replace(emoji, span)

        # Fix specific JS lines in HTML files where textContent was used
        import re
        if file == 'index.html':
            content = re.sub(
                r"eye\.textContent = inp\.type === 'password' \? '.*' : '.*';",
                r"eye.innerHTML = inp.type === 'password' ? '<span class=\"material-symbols-outlined\" style=\"font-size: inherit; vertical-align: middle;\">visibility</span>' : '<span class=\"material-symbols-outlined\" style=\"font-size: inherit; vertical-align: middle;\">visibility_off</span>';",
                content
            )
        elif file == 'admin.html':
            content = re.sub(r"btn\.textContent = '.* Approved';", r"btn.innerHTML = '<span class=\"material-symbols-outlined\" style=\"font-size: inherit; vertical-align: middle;\">check_circle</span> Approved';", content)
            content = re.sub(r"this\.textContent='.* Done';", r"this.innerHTML='<span class=\"material-symbols-outlined\" style=\"font-size: inherit; vertical-align: middle;\">check_circle</span> Done';", content)

        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(content)

print("Done")
