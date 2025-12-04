const tg = window.Telegram.WebApp; // API Telegram
tg.expand(); // развернуть на весь экран

document.getElementById("sendBtn").onclick = () => {
    tg.sendData("Пользователь нажал кнопку!"); // отправляем данные боту
};
