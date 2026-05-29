const { io } = require("socket.io-client");
const express = require("express");
const app = express();

// Web server nhỏ để nền tảng host (như Koyeb) không tắt app
app.get("/", (req, res) => res.send("Hệ thống giữ mạng Vực Thẳm Lãng Quên đang chạy 24/7!"));
app.listen(process.env.PORT || 8000, () => {
    console.log("Web server started!");
});

// Đã ghép chính xác link game của bạn (bỏ dấu / ở cuối để Socket.io không bị lỗi)
const GAME_URL = "https://vucthamlangquen.onrender.com"; 

// Tên 3 hiệp sĩ ảo sẽ đứng canh server cho bạn
const fakePlayers = ["Bot_Hoang", "Bot_Aries", "Bot_Shadow"];

function connectPlayer(username, delay) {
    setTimeout(() => {
        console.log(`[*] Đang thử kết nối cho ${username}...`);
        
        // Kết nối thẳng vào server game
        const socket = io(GAME_URL, {
            transports: ["websocket"],
            forceNew: true
        });

        socket.on("connect", () => {
            console.log(`[+] ${username} đã kết nối vào Vực Thẳm Lãng Quên!`);
            
            // 1. Khai báo tên để hiện lên danh sách "Đang Online"
            socket.emit('registerName', username);

            // 2. Tham gia bản đồ Multiplayer để hiện nhân vật trên màn hình
            socket.emit('joinMultiplayer', {
                playerName: username, 
                x: 100 + (Math.random() * 50), // Cho 3 bot đứng so le nhau một chút
                y: 100 + (Math.random() * 20), 
                hp: 100, 
                maxHp: 100, 
                dead: false, 
                atk: false, 
                gameMode: 'coop',
                raceId: 'human',
                color: '#3498db'
            });
        });

        // 3. Giả lập cơ chế Ping 2 giây 1 lần để Server Render không kích bot ra do nhàn rỗi
        setInterval(() => {
            if (socket.connected) {
                socket.emit('ping', Date.now());
            }
        }, 2000);

        socket.on("disconnect", (reason) => {
            console.log(`[-] ${username} bị ngắt kết nối (${reason}). Đang thử kết nối lại...`);
        });

        socket.on("connect_error", (err) => {
            console.log(`[!] Lỗi server Render: ${err.message}`);
        });

    }, delay);
}

// Cho 3 con bot xếp hàng chui vào game lần lượt cách nhau 4 giây
fakePlayers.forEach((name, index) => {
    connectPlayer(name, index * 4000);
});
