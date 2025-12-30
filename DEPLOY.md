# Cloud Run 部署指南

## 部署到 Google Cloud Run

### 前置需求
- 安裝 Google Cloud SDK (gcloud)
- 登入 Google Cloud 並設置專案

### 部署步驟

#### 方法 1: 使用 gcloud 命令部署

```bash
# 設置專案 ID
export PROJECT_ID=your-project-id
gcloud config set project $PROJECT_ID

# 啟用必要的 API
gcloud services enable cloudbuild.googleapis.com
gcloud services enable run.googleapis.com

# 部署到 Cloud Run（從當前目錄）
gcloud run deploy meeting-room-system \
  --source . \
  --platform managed \
  --region asia-east1 \
  --allow-unauthenticated
```

#### 方法 2: 使用 Docker 構建後部署

```bash
# 構建 Docker 映像
docker build -t gcr.io/$PROJECT_ID/meeting-room-system .

# 推送到 Google Container Registry
docker push gcr.io/$PROJECT_ID/meeting-room-system

# 部署到 Cloud Run
gcloud run deploy meeting-room-system \
  --image gcr.io/$PROJECT_ID/meeting-room-system \
  --platform managed \
  --region asia-east1 \
  --allow-unauthenticated
```

### 重要說明

1. **不需要 node_modules**: 
   - `node_modules` 已在 `.gitignore` 中排除
   - Cloud Run 會根據 `Dockerfile` 自動安裝依賴

2. **PORT 環境變數**:
   - Cloud Run 會自動設置 `PORT` 環境變數
   - 應用程式會自動使用該端口

3. **必要文件**:
   - ✅ `package.json` - 必須提交
   - ✅ `package-lock.json` - 建議提交（確保依賴版本一致）
   - ✅ `Dockerfile` - 必須提交
   - ✅ `index.js` - 必須提交
   - ❌ `node_modules/` - 不需要提交

### 驗證部署

部署完成後，Cloud Run 會提供一個 URL，例如：
```
https://meeting-room-system-xxxxx-ew.a.run.app
```

訪問該 URL 應該會看到 "hello" 網頁。

