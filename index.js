const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// 中間件
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 記憶體中的會議室資料（實際應用中應使用資料庫）
let meetingRooms = [
  { id: 1, name: '會議室 A', capacity: 10, available: true },
  { id: 2, name: '會議室 B', capacity: 20, available: true },
  { id: 3, name: '會議室 C', capacity: 30, available: true }
];

let reservations = [];

// 路由：獲取所有會議室
app.get('/api/rooms', (req, res) => {
  res.json({
    success: true,
    data: meetingRooms
  });
});

// 路由：獲取單一會議室
app.get('/api/rooms/:id', (req, res) => {
  const room = meetingRooms.find(r => r.id === parseInt(req.params.id));
  if (!room) {
    return res.status(404).json({
      success: false,
      message: '會議室不存在'
    });
  }
  res.json({
    success: true,
    data: room
  });
});

// 路由：獲取所有預約
app.get('/api/reservations', (req, res) => {
  res.json({
    success: true,
    data: reservations
  });
});

// 路由：創建預約
app.post('/api/reservations', (req, res) => {
  const { roomId, startTime, endTime, organizer, title } = req.body;

  if (!roomId || !startTime || !endTime || !organizer || !title) {
    return res.status(400).json({
      success: false,
      message: '請提供所有必要資訊'
    });
  }

  const room = meetingRooms.find(r => r.id === parseInt(roomId));
  if (!room) {
    return res.status(404).json({
      success: false,
      message: '會議室不存在'
    });
  }

  // 檢查時間衝突
  const conflict = reservations.find(r => 
    r.roomId === parseInt(roomId) &&
    ((new Date(startTime) >= new Date(r.startTime) && new Date(startTime) < new Date(r.endTime)) ||
     (new Date(endTime) > new Date(r.startTime) && new Date(endTime) <= new Date(r.endTime)) ||
     (new Date(startTime) <= new Date(r.startTime) && new Date(endTime) >= new Date(r.endTime)))
  );

  if (conflict) {
    return res.status(409).json({
      success: false,
      message: '該時段已被預約'
    });
  }

  const reservation = {
    id: reservations.length + 1,
    roomId: parseInt(roomId),
    roomName: room.name,
    startTime,
    endTime,
    organizer,
    title,
    createdAt: new Date().toISOString()
  };

  reservations.push(reservation);

  res.status(201).json({
    success: true,
    data: reservation
  });
});

// 路由：取消預約
app.delete('/api/reservations/:id', (req, res) => {
  const index = reservations.findIndex(r => r.id === parseInt(req.params.id));
  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: '預約不存在'
    });
  }

  reservations.splice(index, 1);
  res.json({
    success: true,
    message: '預約已取消'
  });
});

// 健康檢查
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString()
  });
});

// 根路由
app.get('/', (req, res) => {
  res.json({
    message: '會議室預約管理系統 API',
    version: '1.0.0',
    endpoints: {
      rooms: '/api/rooms',
      reservations: '/api/reservations',
      health: '/health'
    }
  });
});

// 啟動伺服器
app.listen(PORT, () => {
  console.log(`會議室系統伺服器運行在 http://localhost:${PORT}`);
});

