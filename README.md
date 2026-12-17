# 渡鸦河 · 七关战役 V4.0

**直接试玩**　双击 [dist/RavenFord_v4.0.html](dist/RavenFord_v4.0.html)。支持 WebGL 2 的桌面浏览器可离线打开，单独复制这个 HTML 即可分发。首次键盘或鼠标交互后启用声音。左上角标题可选关，问号打开手册。

**继续开发**　从 [src/main.js](src/main.js) 看启动顺序，从 [src/core/session.js](src/core/session.js) 看每帧的战役更新。代码、资源和测试都在本目录中。直接改 dist 里的文件，下次构建时会被覆盖。

## 七关战役

点左上角游戏名可以任选关卡。每关都要让船抵港，同时控制绞盘船与蓝湾港。第 4 关起还要满足下表条件。抵港时尚未完成可以再争夺 18 秒，船体归零会立即失败。P 暂停，Tab 切换地图，战局继续。每次获胜可以拿到交付星，船体至少 24 点、主角在前线亲自打中巨人各再得一星。浏览器允许本地存储时保留该页面每关最高星数。

| 关卡 | 关键决策 | 巨人增援间隔 | 反攻间隔与初始人数 |
| --- | --- | --- | --- |
| Ⅰ 初渡 | 用西境堡截船，再从南哨攻港 | 教学 | 无 |
| Ⅱ 夺械 | 在拖住船和拦住追艇间选择落闸时机 | 剧情伏击 | 无 |
| Ⅲ 双烽 | 船经过前攻下渡口，改变增援归属 | 渡口事件 | 无 |
| Ⅳ 回锋 | 交付时守住西境堡，主动截击赤岩堡来敌 | 9 秒 | 14 秒，8 人 |
| Ⅴ 断援 | 交付时控制松岭堡。北哨开局属于我方 | 7 秒 | 12 秒，9 人 |
| Ⅵ 争渡 | 至少夺下一处渡口，或交付时控制赤岩堡 | 5.8 秒 | 10 秒，10 人 |
| Ⅶ 合围 | 守住石桥镇，同时控制松岭堡或赤岩堡 | 5 秒 | 9 秒，11 人 |

### 红方反击

在地图找标有「营」的红旗。敌方依照关卡侧重、目标距离、驻守人数、交战状态及失去的营地决定进攻方向。左上角预警和红线提前 4 秒显示出兵点与目标。可调小队到路上按人数截击，或在集结时攻占源头取消本次反击。红军抵达友城后消耗守军，进攻人数严格超过守军才夺城。进攻蓝船会沿用船上守备与指挥官甲板战规则。

表中是所有营地仍在红方时的基础间隔。占营后按初始营数除以剩余营数延长后续间隔，拔掉全部敌营后暂停周期出兵。原有守卫重生和渡口事件独立计算。反击队伍在 35 秒后集结时多 3 人。终章从第 32 秒起，新计划间隔乘 0.78，敌营齐全时巨人最快每 3.9 秒增援一名。重型巨人 12 点生命，周期援军 6 点，终章援军 8 点。第四至七关分别限制 7、8、9、10 名活跃巨人。达到上限会等待空位。

### 自测记录

以下来自 Chrome 离线固定指令复演，每秒 60 步。主动路线和待机路线各跑一次，用于核对规则。真人平均通关率、低配设备流畅度和主观难度尚未测量。

| 关卡 | 主动调兵结果 | 待机结果 | 主动 / 待机的周期巨人增援数 |
| --- | --- | --- | --- |
| 回锋 | 胜，62.0 秒 | 负，80.0 秒 | 5 / 8 |
| 断援 | 胜，64.6 秒 | 负，82.6 秒 | 5 / 8 |
| 争渡 | 胜，58.5 秒 | 负，76.5 秒 | 7 / 13 |
| 合围 | 胜，67.4 秒 | 负，85.4 秒 | 9 / 17 |

关卡配置和交付条件在 src/config/chapters.js，反击与增援在 src/strategy/counter.js。tests/seven.js 提供路线，tests/seven.test.js 检查反击、交付和清理。源代码包不含 node_modules，首次构建前执行 npm ci。只玩游戏直接打开 dist 下的单文件即可。

## 战术地图

按 Tab 打开地图。从西境堡的蓝旗拖到河岸空地，让第一队出发。再点一次别处，观察旗帜和虚线改变。点绞盘船让同一队截船。需要继续从据点派兵时先右键取消小队选择。地图不暂停战局，P 可暂停。

| 地图操作 | 结果 |
| --- | --- |
| 从蓝旗拖到另一处据点或船 | 保留原来的合兵、截船、攻占和补防。可划过其他友方据点 |
| 从蓝旗拖到空地 | 按当前比例扣兵并设置岸防旗。多处合兵时，各队仍可分别改令 |
| 点小队人数、上方队列或 Q / E | 选择已派出的部队，含自动增援。最多展示三支邻近编号的小队，按键可以循环选择全部 |
| 选队后点空地 | 前往指定位置。河面落旗吸附至同侧岸边。进入警戒范围后自动迎敌，清场后返回旗位 |
| 选队后点巨人血条 | 跟踪并优先迎击该巨人。目标倒下后就近驻守，等待下一条指令 |
| 选队后点船、城镇、渡口 | 执行截船、增援或占领。进驻时结算兵力并移出小队栏 |
| 右键、Esc 或取消 | 取消选择，指令继续。未选队时右键蓝旗切换自动推进和驻守 |
| X / T | 后两关切换出兵比例 / 急行令。前线和甲板战沿用原键位 |
| G / F | 后两关破阵 / 远程落闸。破阵瞄准优先于小队选择 |

原有三关的交付条件、巨人数值、船体耐久及独立甲板战保持不变。营地功能由城镇承担，占领后补兵并自动支援。岸防旗只标记位置，不生产士兵。小队改令不增加兵力，也不重置攻击冷却。绞盘船出兵需先选登陆范围内的目标，在水上无法通过改令绕开范围限制。重叠时可用队列选队，点巨人血条或据点名牌明确指定目标。

### 代码入口

- src/strategy/tactics.js 管理选择、改令、追击与驻防。src/combat/squads.js 执行指令。
- src/ui/companies.js 负责小队栏、地图坐标和警戒圈。src/input/map.js、keyboard.js 处理操作。
- tests/tactics.test.js 包含 10 项新增规则检查。tests/browser.mjs 覆盖实际鼠标操作和视角切换。
- 旧版存档和旧成品保留在原工程，本目录仅包含 V4.0 所需的文件。

## 沿用 V3.6 的第三人称鼠标操作

主战役和甲板战中，直接移动鼠标即可转镜，滚轮缩放，光标在游戏画面内隐藏。前线用左键攻击、中键锁敌或解除锁定、`C` 换敌。甲板战用 `K` 举盾，左键或 `J` 连击，`Q` 或中键切换锁定，`E` 换敌。两种场景已取消右键拖动和右键长按操作。

- 按 `WASD` 或单击画面可让浏览器锁定鼠标，方便连续转身。浏览器拒绝锁定时，画面范围内仍可转镜。
- `Esc` 释放光标，战斗仍会继续。单击画面或按 `WASD` 恢复转镜。释放后第一次点击画面只恢复操控。需要停止计时时按 `P` 暂停。
- 按 `Tab` 切换到战术地图会恢复光标，保留原有的左键调兵和右键点击蓝旗操作。返回前线时重新接管鼠标。打开菜单、暂停、结算和切换窗口都会释放光标。
- 主战役默认居中跟随。仅用键盘时，持续向前或侧向移动约 0.14 秒后，镜头平滑转到主角身后。用鼠标转镜后保持选定的方向，横移或后退时也不会自动回正。手动锁敌后，镜头优先跟踪目标，解除锁定即可继续转镜。
- 按 `V` 切换自由视角和居中跟随。切回跟随时恢复键盘自动转向，直到下一次移动鼠标。重开或换关保留视角模式，刷新页面恢复默认。

## V3.5 敌方调整（V4.0 前三关沿用）

- 巨人生命由 10 提至 12，移速由 0.65 提至 0.70，攻击间隔由 2 秒缩短至 1.85 秒。每次伤害与 1.05 秒蓄力预警保持不变。满血巨人单靠主角普攻需要命中 6 次，原来为 5 次。
- 夺械、双烽的绞盘船初始守军由 14 人增加到 16 人，初渡仍为 9 人。独立甲板战的敌人参数保持不变。

固定指令复演中，5 条主动调兵路线仍能获胜，3 条全程待机路线仍会失败。初渡通关用时从 30.7 秒增至 38.1 秒。夺械通关时的船体耐久从 30 降至 28，双烽三条路线分别从 26、26、30 变为 24、22、30。复演用于比较同一打法下的变化，实际难度还取决于手动战斗和调兵时机。

## 构建和测试

使用 Node.js 20 或以上版本。在本目录打开终端。依赖安装完毕后执行以下命令。

```powershell
npm run build
npm test
npm run test:browser
```

- `npm run build` 按 package.json 的主、次版本生成单文件。当前产物为 `dist/RavenFord_v4.0.html`。构建脚本还检查模块循环依赖和战局逻辑对浏览器层的反向引用。
- `npm test` 使用 Node 内置测试框架复演 8 条战役路线，另测 7 组规则边界、4 组镜头行为、10 组小队指令逻辑及 15 组新战役测试。无需启动浏览器。
- `npm run test:browser` 使用本机 Chrome，在离线模式加载临时测试版，检查鼠标锁定、释放与锁定被拒时的操作、镜头、调兵、战斗、音频和带场景碰撞的 8 条路线。也可在 PowerShell 中先执行 `$env:BROWSER_CHANNEL = 'msedge'` 选择本机 Edge。
- `npm run check` 依次构建并运行以上两组测试。
- 复制工程到新电脑时可以省略 node_modules。首次开发在工程根目录运行 `npm ci`，从锁文件安装 esbuild 和 playwright-core。已装好依赖后可离线构建。试玩成品无需 Node 或 npm。

## 从哪里改

| 要改的内容 | 主要入口 |
| --- | --- |
| 40 个战役参数、移动、船速、河闸与技能时间 | [config/rules.js](src/config/rules.js) 中的 combatRules、fieldRules、voyage |
| 初始兵力、城镇、双烽渡口、相邻关系 | [config/levels.js](src/config/levels.js) 中的 createNodes 和 roads |
| 关卡巨人分布和重生、据点耐久 | [combat/setup.js](src/combat/setup.js)、[combat/front.js](src/combat/front.js) |
| 手动派兵、登陆、出兵预估 | [strategy/orders.js](src/strategy/orders.js)、[strategy/arrival.js](src/strategy/arrival.js) |
| 自动派兵、渡口增援、追艇、胜负判定 | [strategy/expansion.js](src/strategy/expansion.js)、[strategy/reserves.js](src/strategy/reserves.js)、[strategy/tick.js](src/strategy/tick.js) |
| 跟随转向、镜头构图、鼠标转镜 | [actor/follow.js](src/actor/follow.js)、[render/camera.js](src/render/camera.js)、[input/mouse-look.js](src/input/mouse-look.js) 和 [input/orbit.js](src/input/orbit.js)，参数在 [config/rules.js](src/config/rules.js) 的 followRules |
| 主角行走、登离船、随船移动 | [actor/movement.js](src/actor/movement.js)、[actor/boarding.js](src/actor/boarding.js)、[actor/navigation.js](src/actor/navigation.js) |
| 主角、巨人、小队在主战役中的行为 | [combat/player.js](src/combat/player.js)、[combat/giants.js](src/combat/giants.js)、[combat/squads.js](src/combat/squads.js) |
| 试练与追艇突破后的独立甲板战 | [deck/encounter.js](src/deck/encounter.js) 管理进出和结算，[deck/combat.js](src/deck/combat.js) 处理规则 |
| 视角、地形、角色造型、特效 | [render/frame.js](src/render/frame.js) 串联 render 目录的绘制模块。独立甲板镜头在 [deck/camera.js](src/deck/camera.js) |
| 键盘、地图拖选、鼠标转镜和按钮 | [input](src/input) 目录。甲板输入和普通战局输入分开注册 |
| 任务提示、血条、地图标记、教学和结算 | [ui](src/ui) 目录、[index.html](src/index.html) 和 [styles](src/styles) 目录 |
| 音效和配乐 | [audio/bank.js](src/audio/bank.js) 引入资源，[audio/mixer.js](src/audio/mixer.js) 管理解码与播放 |

改动数值时还要检查手册、提示文案和测试预期。原交付的战斗数值表是发布快照，游戏读取 JavaScript 配置。

## 执行顺序与约定

1. [main.js](src/main.js) 将音效、视角变化、特效和甲板遭遇的回调接给 [core/presentation.js](src/core/presentation.js)，绑定输入，加载模型，再进入 [app/loop.js](src/app/loop.js)。
2. 正常战役每秒 60 步。每步先更新指挥官位置，再更新航行、渡口和追艇，然后处理战斗和占领，最后结算胜负。独立甲板战使用单独的计时器。Tab 切换地图时战局继续。
3. [core/state.js](src/core/state.js) 导出当前战局 game。重开时会替换这个对象。跨关回调应在执行时读取 game，避免保存上一局的引用。位置使用 x、z，计时按秒。阵营 0、1、2 分别为中立、蓝、红。
4. 同一步内，渡口先发援军再结算小队到达。船体损毁优先于交付，船港同时受控优先于超时。调整这些顺序会改变原版复演结果。
5. 生产入口不包含测试接口。浏览器回归专用的 [tests/entry.js](tests/entry.js) 在临时文件内接入测试代码。[tests/fixtures/routes.json](tests/fixtures/routes.json) 保留原包 tests/routes.txt 的 V3.4 结果。[V3.5 预期](tests/fixtures/routes-v3.5.json) 由原版单文件在内存中仅替换上述 4 个数值后独立复演生成，包含中途城镇归属、巨人位置与生命、结算时间和剩余船体耐久等。无画面测试省略树木碰撞，浏览器测试使用真实场景。

## 原版对应关系

- 本版基于原工程的 `RavenFord_v3.4.html`。其 SHA-256 为 `05057ef621a57c487090dcd8f350474f7561f17e1b365c677c5c400cb88b3f76`，与完整交付包内标成 V3.2 的巨人战役及其源码重建结果一致。原始发布物保持原样。
- 原 shell.html 拆成模板、四个样式文件、Three.js、模型、界面图集和 25 条音频。原 base.js 按职责拆分。原 campaign.js、player.js、overlay.js 分散到 config、combat、actor、render 和 ui。原 build.py 的拼接由 [scripts/build.mjs](scripts/build.mjs) 替代。
- 保留原版第一关远距离接引的行为。键盘 F 根据 drilled 判断，按钮还检查 boarded。没有跳过教学时，离船后仍可能再次远距离登船。
- [Three.js r171](vendor/three.r171.js) 保留原始 MIT 许可。第二关音乐 [Crusade](https://incompetech.com/music/royalty-free/index.html?Search=Search&isrc=USUAN1100884) 由 Kevin MacLeod 创作，沿用原工程已剪辑、调音、转码的版本及 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 署名。其余音频来源见 [素材清单](assets/audio-sources.csv)。该清单取自同项目 V3.1 工程，25 个成品 MP3 均已核对一致，清单内的 SHA-256 对应原始素材。

