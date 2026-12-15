/**
 * 词典：auth.fiverr.com 登录流程（社交继续、验证提示、找回密码、输入校验）
 * path: src/dict/auth-flow.js
 * version: 0.1.0
 */
((ns) => {
  'use strict';

  ns.dictionary.add({
    'Email or username': { 'zh-CN': '邮箱或用户名', 'zh-TW': '電子郵件或使用者名稱' },
    'Show password': { 'zh-CN': '显示密码', 'zh-TW': '顯示密碼' },
    'Hide password': { 'zh-CN': '隐藏密码', 'zh-TW': '隱藏密碼' },
    'Continue another way': { 'zh-CN': '换一种方式继续', 'zh-TW': '改用其他方式繼續' },
    'We need an email address to create your account': {
      'zh-CN': '我们需要一个邮箱地址来创建你的账户',
      'zh-TW': '我們需要一個電子郵件地址來建立你的帳戶',
    },
    "Your social account doesn't include email. Without an email address we won’t be able to send you important updates.": {
      'zh-CN': '你的社交账号没有提供邮箱。没有邮箱地址，我们将无法向你发送重要通知。',
      'zh-TW': '你的社群帳號沒有提供電子郵件。沒有電子郵件地址，我們將無法傳送重要通知給你。',
    },
    'Check your inbox': { 'zh-CN': '查看你的收件箱', 'zh-TW': '查看你的收件匣' },
    "Enter your email address and we'll send you a link to reset your password.": {
      'zh-CN': '输入你的邮箱地址，我们会发送一封包含重置密码链接的邮件。',
      'zh-TW': '輸入你的電子郵件地址，我們會寄出一封包含重設密碼連結的郵件。',
    },
    "If your email is registered, you’ll receive a link to reset your password.": {
      'zh-CN': '如果你的邮箱已注册，你会收到一封重置密码的链接。',
      'zh-TW': '如果你的電子郵件已註冊，你會收到一封重設密碼的連結。',
    },
    "Didn’t receive it? Wait a few minutes, or resend link": {
      'zh-CN': '没收到？请等几分钟，或重新发送链接',
      'zh-TW': '沒收到？請等幾分鐘，或重新傳送連結',
    },
    "Instructions will be sent to your email if it’s registered.": {
      'zh-CN': '如果该邮箱已注册，操作说明将发送到你的邮箱。',
      'zh-TW': '如果該電子郵件已註冊，操作說明將寄送到你的電子郵件。',
    },
    "If your address is registered, we’ll email you instructions.": {
      'zh-CN': '如果你的邮箱已注册，我们会通过邮件发送操作说明。',
      'zh-TW': '如果你的電子郵件已註冊，我們會透過郵件寄送操作說明。',
    },
    'Couldn’t send link. Try again later.': {
      'zh-CN': '链接发送失败，请稍后再试。',
      'zh-TW': '連結傳送失敗，請稍後再試。',
    },
    'Time to reset your password has expired, please request a new link.': {
      'zh-CN': '重置密码的时限已过，请重新申请链接。',
      'zh-TW': '重設密碼的時限已過，請重新申請連結。',
    },
    'The passwords you entered do not match': {
      'zh-CN': '两次输入的密码不一致',
      'zh-TW': '兩次輸入的密碼不一致',
    },
    'This password has already been used, please select a new one.': {
      'zh-CN': '该密码此前已使用过，请设置新密码。',
      'zh-TW': '該密碼先前已使用過，請設定新密碼。',
    },
    'Choose a password': { 'zh-CN': '设置密码', 'zh-TW': '設定密碼' },
    'Looks like this email is incomplete': {
      'zh-CN': '这个邮箱似乎没填完整',
      'zh-TW': '這個電子郵件似乎沒填完整',
    },
    'Looks like this username / email is incomplete': {
      'zh-CN': '用户名或邮箱似乎没填完整',
      'zh-TW': '使用者名稱或電子郵件似乎沒填完整',
    },
    "This email's format is not valid. Please try another one.": {
      'zh-CN': '邮箱格式不正确，请换一个试试。',
      'zh-TW': '電子郵件格式不正確，請換一個試試。',
    },
    'Sorry, this email is not available. Please use a different address.': {
      'zh-CN': '抱歉，该邮箱不可用，请更换其他地址。',
      'zh-TW': '抱歉，該電子郵件不可用，請更換其他地址。',
    },
    'This email is already registered. Please use a different address.': {
      'zh-CN': '该邮箱已注册，请更换其他地址。',
      'zh-TW': '該電子郵件已註冊，請更換其他地址。',
    },
    'The email address you entered could not be found.': {
      'zh-CN': '找不到你输入的邮箱地址。',
      'zh-TW': '找不到你輸入的電子郵件地址。',
    },
    'Wrong username or password, please try again.': {
      'zh-CN': '用户名或密码错误，请重试。',
      'zh-TW': '使用者名稱或密碼錯誤，請重試。',
    },
    'Password must be min. 8 characters. Combine numbers, upper and lowercase letters.': {
      'zh-CN': '密码至少 8 个字符，需包含数字与大小写字母。',
      'zh-TW': '密碼至少 8 個字元，需包含數字與大小寫字母。',
    },
    'At least 8 characters': { 'zh-CN': '至少 8 个字符', 'zh-TW': '至少 8 個字元' },
    'At least 1 number': { 'zh-CN': '至少 1 个数字', 'zh-TW': '至少 1 個數字' },
    'At least 1 lowercase letter': { 'zh-CN': '至少 1 个小写字母', 'zh-TW': '至少 1 個小寫字母' },
    'At least 1 uppercase letter': { 'zh-CN': '至少 1 个大写字母', 'zh-TW': '至少 1 個大寫字母' },
    'Looks like there’s been a glitch. Please try again.': {
      'zh-CN': '好像出了点小故障，请重试。',
      'zh-TW': '好像出了點小故障，請重試。',
    },
    'Something went wrong. Try again.': { 'zh-CN': '出了问题，请重试。', 'zh-TW': '出了問題，請重試。' },
  });

  ns.dictionary.add(
    {},
    [
      {
        test: /^Looks like there's a problem to connect via your (.+) account\. Please try again\.$/,
        'zh-CN': '通过你的 $1 账号连接时出现问题，请重试。',
        'zh-TW': '透過你的 $1 帳號連線時發生問題，請重試。',
      },
    ],
  );
})((window.FiverrCN = window.FiverrCN || {}));
