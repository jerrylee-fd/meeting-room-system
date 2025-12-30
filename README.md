# 會議室預約管理系統

一個簡單的會議室預約管理系統 API，使用 Node.js 和 Express 構建。

## 功能

- 查看所有會議室
- 查看單一會議室資訊
- 創建會議室預約
- 查看所有預約
- 取消預約
- 時間衝突檢測

## 快速開始

### 本地開發

1. 安裝依賴：
```bash
npm install
```

2. 啟動伺服器：
```bash
npm start
```

開發模式（自動重啟）：
```bash
npm run dev
```

伺服器將運行在 `http://localhost:3000`

### 使用 Docker

1. 建置映像：
```bash
docker build -t meeting-room-system .
```

2. 運行容器：
```bash
docker run -p 3000:3000 meeting-room-system
```

## API 端點

### 獲取所有會議室
```
GET /api/rooms
```

### 獲取單一會議室
```
GET /api/rooms/:id
```

### 獲取所有預約
```
GET /api/reservations
```

### 創建預約
```
POST /api/reservations
Body:
{
  "roomId": 1,
  "startTime": "2024-01-15T10:00:00Z",
  "endTime": "2024-01-15T11:00:00Z",
  "organizer": "張三",
  "title": "專案會議"
}
```

### 取消預約
```
DELETE /api/reservations/:id
```

### 健康檢查
```
GET /health
```

## 環境變數

- `PORT`: 伺服器端口（預設：3000）
- `NODE_ENV`: 環境模式（development/production）

## 技術棧

- Node.js
- Express.js
- CORS
- dotenv

## 授權

MIT License

