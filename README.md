# 燕子窠生态茶园互动探究作业｜希沃友好版 H5

本项目是完整四任务版本，已做希沃链接解析优化：

- 首页学生入口
- 任务一：自然密码
- 任务二：科技密码（第2—4题计分修正版，已删除重复答案显示）
- 任务三：产业密码
- 任务四：发展密码
- 教师端数据看板
- 网页标题、描述、OG 分享识别信息、图标、manifest
- 可部署到 Render，生成公网 HTTPS 链接后插入希沃白板

## 本地运行

```bash
npm install
npm start
```

本地打开：

```text
http://localhost:3000
```

注意：`localhost` 只能自己电脑打开，不能放进希沃给学生使用。

## Render 部署

Build Command：

```text
npm install
```

Start Command：

```text
npm start
```

Root Directory：

```text
留空
```

部署成功后，复制 Render 给出的公网链接，例如：

```text
https://yanzike-tea-agriculture-app.onrender.com
```

## 希沃里怎么插入

在希沃白板中选中文字、图片或按钮，添加超链接，填入 Render 公网 HTTPS 链接：

```text
https://你的项目名.onrender.com
```

不要填：

```text
http://localhost:3000/
https://dashboard.render.com/...
file:///C:/Users/...
GitHub 仓库地址
zip 文件地址
```

## 推荐课堂用法

1. 上课前先打开一次 Render 链接，避免免费版休眠导致第一次加载慢。
2. 希沃课件中放一个按钮：`点击进入：燕子窠生态茶园互动探究作业`。
3. 也可以把 Render 链接生成二维码，放到希沃页面中，学生扫码进入。
4. 教师端口令保持原页面设置：`12345`。
