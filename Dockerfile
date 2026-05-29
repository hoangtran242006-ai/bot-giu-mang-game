# Sử dụng môi trường Node.js siêu nhẹ
FROM node:18-alpine

# Tạo thư mục làm việc trong container
WORKDIR /app

# Copy file cấu hình package.json vào trước
COPY package.json ./

# Cài đặt các thư viện (express, socket.io-client)
RUN npm install

# Copy toàn bộ code (file bot.js) vào container
COPY . .

# Mở cổng 8000 giống như trong code bot.js của bạn
EXPOSE 8000

# Lệnh để khởi chạy bot
CMD ["npm", "start"]
