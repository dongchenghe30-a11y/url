# ImageURL.tools 服务器部署指南

> 适用于 Ubuntu 20.04+ / Debian 11+ 服务器
> 
> **项目组成：**
> - **前端**：`app/` (React + Vite + TypeScript + Tailwind CSS)
> - **后端**：`server/` (Node.js + Express，提供图片上传 API)
> 
> **技术支持**：dongchenghe30-a11y
> 
> **最后更新**：2026-04-15

## 📝 版本更新记录

| 日期 | 更新内容 |
|------|---------|
| 2026-04-15 | 导航栏 + 页脚背景色统一为 `#39A1D7`，文字改为白色 |
| 2026-04-15 | 6 个工具页面添加「使用方法」引导卡片（上传前显示 3 步操作说明） |
| 2026-04-15 | UrlGenerator 复制按钮排版优化（flex 行内布局） |
| 2026-04-15 | 修复西班牙语等多语言 Tab 按钮换行问题 |
| 2026-04-12 | 项目初始化，支持 6 种语言（中/英/西/法/德/日），5 大图片处理工具 |

---

## 📋 目录

0. [版本更新记录](#-版本更新记录)
1. [服务器环境准备](#1-服务器环境准备)
2. [项目文件上传](#2-项目文件上传)
3. [安装依赖](#3-安装依赖)
4. [Nginx 反向代理配置](#4-nginx-反向代理配置)
5. [PM2 进程管理](#5-pm2-进程管理)
6. [SSL 证书配置](#6-ssl-证书配置)
7. [防火墙设置](#7-防火墙设置)
8. [域名解析](#8-域名解析)
9. [验证部署](#9-验证部署)
10. [常用命令汇总](#10-常用命令汇总)
11. [常见问题排查](#11-常见问题排查)

---

## 1. 服务器环境准备

### 1.1 连接服务器

```bash
ssh root@your-server-ip
# 或使用普通用户
ssh your-user@your-server-ip
```

### 1.2 安装基础软件

```bash
# 更新系统
apt update && apt upgrade -y

# 安装必要软件
apt install -y curl wget git unzip nginx certbot python3-certbot-nginx
```

### 1.3 安装 Node.js 18+

```bash
# 使用 NodeSource 安装 Node.js 18
curl -fsSL https://deb.nodesource.com/setup_18.x | bash -
apt install -y nodejs

# 验证安装
node -v    # 应显示 v18.x.x 或更高
npm -v     # 应显示 9.x.x 或更高
```

### 1.4 安装 PM2 进程管理器

```bash
npm install -g pm2

# 设置开机自启
pm2 startup
```

---

## 2. 项目文件上传

### 2.1 创建项目目录

```bash
# 创建项目目录
mkdir -p /var/www/imageurl
cd /var/www/imageurl

# 创建子目录
mkdir -p app server
```

### 2.2 上传文件（选择一种方式）

#### 方式一：使用 Git（推荐）

```bash
cd /var/www/imageurl

# 如果使用 GitHub
git clone https://github.com/your-username/imageurl-tools.git .

# 或拉取私有仓库
git clone https://github.com/dongchenghe30-a11y/imageurl-tools.git .
```

#### 方式二：使用 SCP 上传本地文件

```bash
# 在本地电脑执行
scp -r ./app root@your-server-ip:/var/www/imageurl/
scp -r ./server root@your-server-ip:/var/www/imageurl/
```

#### 方式三：使用 SFTP 工具

- 使用 FileZilla、WinSCP 等工具连接服务器
- 上传本地 `app/` 和 `server/` 目录到 `/var/www/imageurl/`

### 2.3 设置目录权限

```bash
cd /var/www/imageurl

# 设置目录所有者
chown -R www-data:www-data /var/www/imageurl

# 设置目录权限
chmod -R 755 /var/www/imageurl

# uploads 目录需要可写
mkdir -p server/uploads
chmod 777 server/uploads
```

---

## 3. 安装依赖

### 3.1 安装前端依赖

```bash
cd /var/www/imageurl/app

# 安装依赖
npm install

# 构建生产版本
npm run build
```

> 构建完成后，前端文件会生成在 `app/dist/` 目录

> **UI 说明**：导航栏和页脚背景色为 `#39A1D7`（品牌蓝），文字为白色；每个工具功能区上方有操作引导卡片，无需后端即可展示。

### 3.2 安装后端依赖

```bash
cd /var/www/imageurl/server

# 安装依赖
npm install
```

---

## 4. Nginx 反向代理配置

### 4.1 创建 Nginx 配置文件

```bash
nano /etc/nginx/sites-available/imageurl
```

### 4.2 写入配置内容

```nginx
# HTTP 配置（用于后续 SSL 证书申请）
server {
    listen 80;
    listen [::]:80;
    
    # 替换为你的域名
    server_name imageurl.tools www.imageurl.tools;
    
    # 前端静态文件
    root /var/www/imageurl/app/dist;
    index index.html;
    
    # 前端路由支持
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    # 后端 API 反向代理
    location /api/ {
        proxy_pass http://127.0.0.1:3001/api/;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        
        # 上传大文件支持
        client_max_body_size 50M;
    }
    
    # 上传图片静态访问
    location /uploads/ {
        proxy_pass http://127.0.0.1:3001/uploads/;
        proxy_cache off;
        expires 30d;
        add_header Cache-Control "public, immutable";
    }
    
    # 静态资源缓存
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2)$ {
        expires 30d;
        add_header Cache-Control "public, immutable";
    }
}
```

### 4.3 启用站点配置

```bash
# 创建软链接
ln -s /etc/nginx/sites-available/imageurl /etc/nginx/sites-enabled/

# 测试配置
nginx -t

# 重载 Nginx
systemctl reload nginx
```

---

## 5. PM2 进程管理

### 5.1 创建 PM2 配置文件

```bash
cd /var/www/imageurl/server
nano ecosystem.config.js
```

### 5.2 写入配置

```javascript
module.exports = {
  apps: [{
    name: 'imageurl-api',
    script: 'server.js',
    cwd: '/var/www/imageurl/server',
    instances: 1,
    autorestart: true,
    watch: false,
    max_memory_restart: '500M',
    env: {
      NODE_ENV: 'production',
      PORT: 3001
    },
    error_file: '/var/log/pm2/imageurl-error.log',
    out_file: '/var/log/pm2/imageurl-out.log',
    log_date_format: 'YYYY-MM-DD HH:mm:ss'
  }]
}
```

### 5.3 创建日志目录并启动

```bash
# 创建日志目录
mkdir -p /var/log/pm2

# 启动服务
pm2 start ecosystem.config.js

# 保存 PM2 状态（开机自启）
pm2 save

# 设置开机自启
pm2 startup
```

---

## 6. SSL 证书配置

### 6.1 申请 Let's Encrypt 免费证书

```bash
# 确保域名已解析到服务器
certbot --nginx -d imageurl.tools -d www.imageurl.tools
```

### 6.2 证书自动续期

Let's Encrypt 证书有效期为 90 天，Certbot 会自动配置定时续期任务。

验证续期是否配置：

```bash
systemctl status certbot.timer
```

手动测试续期：

```bash
certbot renew --dry-run
```

---

## 7. 防火墙设置

### 7.1 配置 UFW 防火墙

```bash
# 查看当前状态
ufw status

# 开放必要端口
ufw allow 22/tcp    # SSH
ufw allow 80/tcp    # HTTP
ufw allow 443/tcp   # HTTPS

# 启用防火墙
ufw enable
```

### 7.2 云服务器额外配置

如果使用阿里云、腾讯云、AWS 等云服务器，还需要在控制台的安全组中开放：
- 22 (SSH)
- 80 (HTTP)
- 443 (HTTPS)

---

## 8. 域名解析

### 8.1 添加 DNS 记录

在你的域名服务商（阿里云、腾讯云、Cloudflare 等）添加以下 DNS 记录：

| 记录类型 | 主机记录 | 记录值 |
|---------|---------|--------|
| A | @ | 服务器 IP |
| A | www | 服务器 IP |

### 8.2 等待生效

DNS 解析通常需要几分钟到几小时生效。可使用以下命令验证：

```bash
# Windows
nslookup imageurl.tools

# Linux/Mac
dig imageurl.tools
```

---

## 9. 验证部署

### 9.1 检查服务状态

```bash
# 检查 Nginx
systemctl status nginx

# 检查 PM2
pm2 status

# 检查 PM2 日志
pm2 logs imageurl-api --lines 50
```

### 9.2 测试访问

在浏览器中访问：
- `http://imageurl.tools` - 前端页面
- `http://imageurl.tools/api/health` - 后端 API 健康检查

### 9.3 测试图片上传功能

1. 访问 `http://imageurl.tools`
2. 上传一张图片
3. 点击复制按钮获取直链
4. 访问返回的 URL 验证图片可访问

---

## 10. 常用命令汇总

### Nginx 命令

```bash
# 重载配置
nginx -s reload

# 测试配置
nginx -t

# 重启 Nginx
systemctl restart nginx

# 查看状态
systemctl status nginx
```

### PM2 命令

```bash
# 查看进程状态
pm2 status

# 查看日志
pm2 logs imageurl-api

# 重启服务
pm2 restart imageurl-api

# 停止服务
pm2 stop imageurl-api

# 删除进程
pm2 delete imageurl-api

# 监控资源
pm2 monit
```

### SSL 证书

```bash
# 续期证书
certbot renew

# 查看证书信息
certbot certificates
```

---

## 11. 常见问题排查

### Q1: 页面显示 502 Bad Gateway

**原因**：后端服务未启动或端口被占用

**解决**：
```bash
# 检查 PM2 状态
pm2 status

# 查看后端日志
pm2 logs imageurl-api

# 重启后端
pm2 restart imageurl-api
```

### Q2: 图片上传失败

**原因**：uploads 目录权限不足

**解决**：
```bash
chmod 777 /var/www/imageurl/server/uploads
```

### Q3: 证书申请失败

**原因**：域名未解析到服务器 / 防火墙未开放 80 端口

**解决**：
```bash
# 确认域名解析
nslookup imageurl.tools

# 确认防火墙开放
ufw status
```

### Q4: CSS/JS 文件 404

**原因**：前端构建目录路径不正确

**解决**：
```bash
# 检查 dist 目录
ls -la /var/www/imageurl/app/dist/

# 重新构建
cd /var/www/imageurl/app
npm run build
```

### Q5: HTTPS 不生效

**原因**：Nginx 配置未包含 SSL 证书

**解决**：
```bash
# 重新申请证书（会自动修改 Nginx 配置）
certbot --nginx -d imageurl.tools -d www.imageurl.tools

# 重载 Nginx
nginx -s reload
```

---

## 📞 获取帮助

如有问题，请检查：
1. PM2 日志：`pm2 logs imageurl-api`
2. Nginx 错误日志：`tail -f /var/log/nginx/error.log`
3. 系统日志：`journalctl -xe`

---

**祝你部署顺利！** 🚀
