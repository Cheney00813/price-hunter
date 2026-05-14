
## 1. Architecture Design
```mermaid
graph TB
  subgraph Frontend
    A[React 应用] --&gt; B[页面组件]
    B --&gt; C[路由管理]
    C --&gt; D[状态管理]
  end
  A --&gt; E[本地存储]
```

## 2. Technology Description
- Frontend: React@18 + TypeScript + tailwindcss@3 + vite
- Initialization Tool: vite-init
- Backend: None (纯前端应用，使用本地存储)
- Database: LocalStorage (收藏功能)

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | 首页 |
| /category | 分类页 |
| /product/:id | 商品详情页 |
| /favorites | 我的收藏页 |

## 4. API Definitions (if backend exists)
不适用，本项目为纯前端应用，数据使用本地模拟数据。

## 5. Server Architecture Diagram (if backend exists)
不适用

## 6. Data Model
### 6.1 Data Model Definition
```mermaid
erDiagram
  PRODUCT {
    string id
    string name
    number price
    string category
    string image
    string description
    boolean featured
  }
  CATEGORY {
    string id
    string name
    string icon
  }
```

### 6.2 Data Definition Language
不使用数据库，商品数据为模拟数据，存储在前端代码中；收藏数据使用 localStorage 存储。

