# 使用官方 Node.js 運行時作為基礎映像
FROM node:18-alpine

# 設置工作目錄
WORKDIR /app

# 複製 package.json 和 package-lock.json（如果存在）
COPY package*.json ./

# 安裝依賴
RUN npm ci --only=production

# 複製應用程式碼
COPY . .

# 暴露端口（Cloud Run 會自動設置 PORT 環境變數）
EXPOSE 8080

# 設置環境變數
ENV NODE_ENV=production

# 啟動應用
CMD ["node", "index.js"]

