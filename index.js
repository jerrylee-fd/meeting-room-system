const express = require('express');
require('dotenv').config();

const app = express();
// Cloud Run 會自動設置 PORT 環境變數，本地開發時使用 3000
const PORT = process.env.PORT || 3000;

// 根路由 - 顯示 hello 網頁
app.get('/', (req, res) => {
  res.send('<h1>hello</h1>');
});

// 啟動伺服器
app.listen(PORT, () => {
  console.log(`伺服器運行在 http://localhost:${PORT}`);
});

