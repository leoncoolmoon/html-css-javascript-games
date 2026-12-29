# [HTML/CSS and JavaScript Games Collection / HTML/CSS 和 JavaScript 游戏合集](https://leoncoolmoon.github.io/html-css-javascript-games/) 🎮

A modernized, decentralized, and Progressive Web App (PWA) collection of 50 interactive games. 🎯🕹

一个现代化、去中心化的渐进式 Web 应用程序 (PWA) 游戏合集，包含 50 款互动游戏。 🎯🕹

## Key Features / 主要特性 🚀

- **Modern UI**: A responsive, card-based grid layout built with CSS Grid and Flexbox.
- **现代 UI**: 使用 CSS Grid 和 Flexbox 构建的响应式卡片式网格布局。
- **Multilingual**: Unified English and Chinese support with seamless switching.
- **多语言**: 统一的中英文支持，可无缝切换。
- **Decentralized Architecture**: Game metadata (names and descriptions) is stored locally within each game's `README.md` for easier maintenance.
- **去中心化架构**: 游戏元数据（名称和描述）存储在每个游戏的 `README.md` 中，更易于维护。
- **PWA Support**: Installable on mobile and desktop. After the first online visit, the app shell, covers, metadata and every local game file are precached, so the collection works offline. Quiz, Hangman, Speed Typing and the word games fall back to built-in question, word and quote banks when their online APIs are unavailable; a few upstream games still load third-party libraries or images from CDNs and need a connection until those assets are localized.
- **PWA 支持**: 可在移动端和桌面端安装。首次在线访问后会预缓存应用外壳、封面、元数据以及全部本地游戏文件，离线时也能打开合集。问答、猜词、打字和单词类游戏在在线接口不可用时会自动使用内置题库、词库或引语；少数上游游戏仍会从 CDN 加载第三方库或图片，在将这些资源本地化之前需要联网。
- **Search Functionality**: Real-time filtering to find your favorite games instantly.
- **搜索功能**: 实时过滤，瞬间找到你喜爱的游戏。

## How it Works / 工作原理 🛠

The project uses a data-driven approach: / 该项目采用数据驱动的方法：
1. Each game directory contains a `README.md` with an embedded JSON metadata block (`GAME_META`). / 每个游戏目录都包含一个 `README.md`，其中嵌入了 JSON 元数据块 (`GAME_META`)。
2. The root `path.js` defines the list of available games. / 根目录下的 `path.js` 定义了可用游戏的列表。
3. The main `index.html` dynamically aggregates this data to render the home page. / 主页面 `index.html` 动态汇总这些数据以渲染主页。
4. `sw.js` precaches the app shell and every game asset listed in `precache-manifest.js`. If you add or change any files, run `node tools/build-precache.mjs` to refresh that list and its content-based cache version (the script also checks that the game counts in `path.js`, `README.md`, `index.html` and `manifest.json` agree). / `sw.js` 会预缓存应用外壳以及 `precache-manifest.js` 中列出的所有游戏资源。新增或修改文件后，请运行 `node tools/build-precache.mjs` 重新生成清单和基于内容哈希的缓存版本（该脚本还会校验 `path.js`、`README.md`、`index.html`、`manifest.json` 中的游戏数量是否一致）。

## Game List / 游戏列表 📋

| # | English Name | Chinese Name | Category |
| :--- | :--- | :--- | :--- |
| 01 | Candy Crush Game | 糖果传奇游戏 | Puzzle |
| 02 | Archery Game | 射箭游戏 | Arcade |
| 03 | Speed Typing Game | 打字速度游戏 | Typing |
| 04 | Breakout Game | 打砖块游戏 | Arcade |
| 05 | Minesweeper Game | 扫雷游戏 | Logic |
| 06 | Tower Blocks Game | 塔楼游戏 | Arcade |
| 07 | Ping Pong Game | 乒乓球游戏 | Arcade |
| 08 | Tetris Game | 俄罗斯方块游戏 | Puzzle |
| 09 | Tilting Maze Game | 倾斜迷宫游戏 | Arcade |
| 10 | Memory Card Game | 记忆卡片游戏 | Puzzle |
| 11 | Rock Paper Scissors Game | 剪刀石头布游戏 | Arcade |
| 12 | Type Number Guessing Game | 输入数字猜谜游戏 | Typing |
| 13 | Tic Tac Toe Game | 井字棋游戏 | Board |
| 14 | Snake Game | 贪吃蛇游戏 | Arcade |
| 15 | Connect discs Game | 多子连珠游戏 | Board |
| 16 | Insect Catch Game | 捕虫游戏 | Arcade |
| 17 | Typing Game | 打字游戏 | Typing |
| 18 | Hangman Game | 绞刑架游戏 | Spelling |
| 19 | Flappy Bird Game | Flappy Bird 游戏 | Arcade |
| 20 | Crossy Road Game | 过马路游戏 | Arcade |
| 21 | 2048 Game | 2048 游戏 | Logic |
| 22 | Dice Roll Simulator | 骰子投掷模拟器 | Arcade |
| 23 | Shape Clicker Game | 形状点击游戏 | Arcade |
| 24 | Typing Game | 打字游戏 | Typing |
| 25 | Speak Number Guessing Game | 说出数字猜谜游戏 | Arcade |
| 26 | Fruit Slicer Game | 水果切割游戏 | Arcade |
| 27 | Quiz Game | 测验游戏 | Puzzle |
| 28 | Emoji Catcher Game | 表情符号捕捉游戏 | Arcade |
| 29 | Whack A Mole Game | 打地鼠游戏 | Arcade |
| 30 | Guess Number Game | 猜数字游戏 | Puzzle |
| 31 | Air Hockey Game | 空气曲棍球游戏 | Arcade |
| 32 | 24 Point Poker Game | 24 点扑克 | Logic |
| 33 | Snakes & Ladders | 蛇与梯子 | Board |
| 34 | Neon Rotor: Endless Air War | 霓虹旋翼：无尽空战 | Arcade |
| 35 | Rubik's Cube Game | 魔方游戏 | Puzzle |
| 36 | River crossing Game | 渡河谜题 | Logic |
| 37 | Word Search Relaxed | 单词搜索（轻松版） | Spelling |
| 38 | Pac-Man Game | 吃豆人游戏 | Arcade |
| 39 | Chess Game | 国际象棋 | Board |
| 40 | Doodle Jump Game | 涂鸦跳跃 | Arcade |
| 41 | Solitaire Game | 纸牌游戏 | Puzzle |
| 42 | Sudoku Game | 数独游戏 | Logic |
| 43 | Wordle Game | 猜单词游戏 (Wordle) | Spelling |
| 44 | Simon Says Game | 西蒙说 | Puzzle |
| 45 | Sliding Puzzle Game | 滑动拼图 | Logic |
| 46 | Word Square | 单词方块 | Spelling |
| 47 | Pidan Maze | 皮蛋迷宫 | Arcade |
| 48 | Treasure Island | 宝藏岛 | Arcade |
| 49 | Aussie Money Shop | 澳币小商店 | Logic |
| 50 | Bus Rush | 巴士冲刺 | Puzzle |

## Forked From
Original project by [he-is-talha](https://github.com/he-is-talha/html-css-javascript-games).

## License
The MIT License. See `LICENSE` for details.
