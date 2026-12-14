// Khi xem mẫu trực tiếp, nội dung gốc nằm trong noi-dung.js.
const cardSettings = {"messages":["Chúc em iu giáng sinh vui vẻ","Hy vọng năm nay, \nvà nhiều năm sau","Mình sẽ mãi mãi bên nhau"],"finalText":"Gửi bạn thật nhiều yêu thương 💙","backgroundText":"Happy new year","backgroundColor":"#ffa3e0","textColor":"#ffffff","heartColor":"#ff69b4","music":"./assets/user_music.mp3"};

function toRgb(hex, fallback) {
  if (!/^#[0-9a-f]{6}$/i.test(hex)) return fallback;
  const [r, g, b] = hex.slice(1).match(/../g).map(channel => parseInt(channel, 16));
  return { r, g, b };
}

const cardContent = {
  ...countdownContent,
  ...cardSettings,
  backgroundText: (cardSettings.backgroundText ?? countdownContent.backgroundText) || " ",
  messages: (cardSettings.messages ?? countdownContent.messages).filter(message => message.trim()),
  textColor: toRgb(cardSettings.textColor, countdownContent.textColor),
  heartColor: toRgb(cardSettings.heartColor, countdownContent.heartColor),
  music: cardSettings.music || ""
};
