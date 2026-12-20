# Glaze Icons (1430)

Glazed multi-tone icons for `<FeatureIcon>` (card hero icons, app entries, empty and result states). Each icon is its own registry item: `npx shadcn@latest add @glaze/icon-<name>`, then `import { XxxIcon } from '@/components/icons/<name>'` and pass the component: `<FeatureIcon icon={WalletIcon} hue="mint" />`. Standalone: `<WalletIcon hue="lemon" size={32} />` (`variant`: `glaze` | `flat` | `mono`). Every icon plays a short hover motion that acts out its meaning (`trigger`: `hover` | `parent` | `none`; controlled `hover` boolean; reduced-motion aware). Controls and list rows keep using `@phosphor-icons/react`.

## Files & Documents (文件与文档)

`archive` 归档箱 · `binder` 活页夹 · `certificate` 证书 · `clipboard` 剪贴板 · `clipboard-check` 检查完成 · `clipboard-list` 清单 · `clipboard-plus` 新建清单 · `clipboard-text` 记录板 · `clipboard-x` 清单作废 · `cloud-download` 云端下载 · `cloud-upload` 上传到云端 · `contract` 合同 · `file` 文件 · `file-archive` 压缩包 · `file-audio` 音频文件 · `file-chart` 报表文件 · `file-check` 文件已审核 · `file-clock` 文件历史 · `file-code` 代码文件 · `file-database` 数据文件 · `file-diff` 文件对比 · `file-down` 下载文件 · `file-heart` 收藏的文件 · `file-image` 图片文件 · `file-lock` 加密文件 · `file-minus` 移除文件 · `file-plus` 新建文件 · `file-search` 查找文件 · `file-signature` 签署文件 · `file-spreadsheet` 表格文件 · `file-stack` 一叠文件 · `file-star` 星标文件 · `file-text` 文本文件 · `file-up` 上传文件 · `file-video` 视频文件 · `file-warning` 异常文件 · `file-x` 删除文件 · `files` 多个文件 · `filing-cabinet` 文件柜 · `folder` 文件夹 · `folder-check` 文件夹已同步 · `folder-code` 代码目录 · `folder-down` 下载文件夹 · `folder-heart` 收藏夹 · `folder-lock` 加密文件夹 · `folder-minus` 移除文件夹 · `folder-open` 打开的文件夹 · `folder-plus` 新建文件夹 · `folder-search` 查找文件夹 · `folder-star` 星标文件夹 · `folder-tree` 目录树 · `folder-up` 上传文件夹 · `folder-user` 个人文件夹 · `folder-x` 删除文件夹 · `folders` 多个文件夹 · `inbox` 收件箱 · `library` 书库 · `newspaper` 报纸 · `notebook` 笔记本 · `notebook-pen` 写笔记 · `notebook-tabs` 分区笔记本 · `notepad` 便笺本 · `paperclip` 回形针 · `scroll` 卷轴 · `stamp` 印章 · `stapler` 订书机 · `sticky-note` 便利贴 · `sticky-notes` 一叠便利贴

## Text & Editing (文本与编辑)

`align-center` 居中对齐 · `align-justify` 两端对齐 · `align-left` 左对齐 · `align-right` 右对齐 · `baseline` 基线 · `bold` 加粗 · `case-sensitive` 区分大小写 · `clipboard-paste` 粘贴 · `copy` 复制 · `drop-cap` 首字下沉 · `eraser` 橡皮擦 · `heading` 标题 · `heading-1` 一级标题 · `heading-2` 二级标题 · `heading-3` 三级标题 · `highlighter` 荧光笔 · `indent` 增加缩进 · `italic` 斜体 · `letter-spacing` 字间距 · `line-height` 行高 · `list` 列表 · `list-checks` 核对清单 · `list-ordered` 有序列表 · `list-plus` 添加列表项 · `list-todo` 待办 · `list-tree` 树形列表 · `outdent` 减少缩进 · `pen` 钢笔 · `pencil` 铅笔 · `pilcrow` 段落标记 · `quote` 引号 · `remove-formatting` 清除格式 · `signature` 签名 · `spell-check` 拼写检查 · `square-pen` 编辑 · `strikethrough` 删除线 · `subscript` 下标 · `superscript` 上标 · `table` 表格 · `table-of-contents` 目录 · `text-color` 文字颜色 · `text-cursor` 输入光标 · `text-quote` 引用块 · `text-search` 查找文本 · `text-select` 选中文本 · `text-size` 字号 · `type` 字体 · `underline` 下划线 · `wrap-text` 自动换行

## Interface (通用界面)

`appearance` 外观 · `badge` 认证 · `badge-plus` 添加徽章 · `ban` 禁止 · `bomb` 炸弹 · `bookmark` 书签 · `bookmark-check` 已收藏 · `bookmark-plus` 加入收藏 · `bookmark-x` 取消收藏 · `check` 对勾 · `checkbox` 复选框 · `checks` 全部完成 · `circle-alert` 警告 · `circle-check` 完成 · `circle-dot` 单选 · `circle-ellipsis` 更多选项 · `circle-help` 帮助 · `circle-minus` 移除 · `circle-plus` 添加 · `circle-x` 关闭 · `command` 命令键 · `crosshair` 准星 · `cursor` 光标 · `cursor-text` 文本光标 · `delete` 退格 · `ellipsis-vertical` 更多 · `eye` 查看 · `eye-off` 隐藏 · `filter` 筛选 · `filter-x` 清除筛选 · `flag` 旗帜 · `flag-triangle` 三角旗 · `grip-vertical` 拖动手柄 · `hand-grab` 抓取 · `hand-pointer` 手型指针 · `heart-circle` 喜欢 · `info` 信息 · `lasso` 套索 · `link` 链接 · `list-filter` 筛选列表 · `loader` 加载中 · `maximize` 全屏 · `menu` 菜单 · `minimize` 退出全屏 · `minus` 减号 · `more-horizontal` 更多 · `mouse-pointer-click` 点击 · `octagon-alert` 严重错误 · `octagon-x` 停止 · `pin` 图钉 · `pin-off` 取消置顶 · `plus` 加号 · `plus-square` 添加 · `search` 搜索 · `search-sparkle` 智能搜索 · `settings` 设置 · `shortcut` 应用 · `sliders` 调节 · `sliders-vertical` 竖向调节 · `sort` 排序 · `sort-ascending` 升序 · `sort-descending` 降序 · `sparkle` 闪光 · `sparkles` 智能 · `split-view` 分栏 · `square-check` 已勾选 · `square-dot` 方形圆点 · `square-minus` 折叠 · `square-x` 方形关闭 · `star` 星标 · `star-circle` 精选 · `star-half` 半星 · `star-off` 取消星标 · `toggle` 开关 · `trash` 删除 · `triangle-alert` 注意 · `unlink` 取消链接 · `x` 关闭 · `zoom-in` 放大 · `zoom-out` 缩小

## Layout (布局与视图)

`app-window` 应用窗口 · `app-windows` 多窗口 · `bring-to-front` 置于顶层 · `browser` 浏览器 · `carousel` 轮播 · `columns` 分栏 · `columns-3` 三栏 · `dock` 程序坞 · `fullscreen` 全屏 · `gallery-view` 画廊视图 · `grid` 网格 · `grid-3x3` 九宫格 · `kanban` 看板 · `layout-cards` 卡片布局 · `layout-dashboard` 仪表盘布局 · `layout-grid` 网格布局 · `layout-list` 列表布局 · `layout-template` 模板布局 · `masonry` 瀑布流 · `panel-bottom` 底部面板 · `panel-left-close` 收起侧栏 · `panel-left-open` 展开侧栏 · `panel-right` 右侧面板 · `panel-top` 顶部面板 · `resize` 调整大小 · `rows` 分行 · `separator-horizontal` 水平分隔 · `separator-vertical` 垂直分隔 · `sidebar` 侧边栏 · `tabs` 标签页

## Arrows (箭头与方向)

`arrow-big-down` 粗箭头向下 · `arrow-big-left` 粗箭头向左 · `arrow-big-right` 粗箭头向右 · `arrow-big-up` 粗箭头向上 · `arrow-down` 向下箭头 · `arrow-down-left` 左下箭头 · `arrow-down-right` 右下箭头 · `arrow-down-to-line` 到底部 · `arrow-left` 向左箭头 · `arrow-left-right` 左右箭头 · `arrow-right` 向右箭头 · `arrow-up` 向上箭头 · `arrow-up-down` 上下箭头 · `arrow-up-left` 左上箭头 · `arrow-up-right` 右上箭头 · `arrow-up-to-line` 回到顶部 · `arrows-merge` 合流 · `arrows-split` 分流 · `chevron-down` 向下展开 · `chevron-left` 上一个 · `chevron-right` 下一个 · `chevron-up` 向上收起 · `chevrons-down` 置底 · `chevrons-left` 最前 · `chevrons-right` 最后 · `chevrons-up` 置顶 · `circle-arrow-down` 圆形下箭头 · `circle-arrow-left` 圆形左箭头 · `circle-arrow-right` 圆形右箭头 · `circle-arrow-up` 圆形上箭头 · `circle-chevron-down` 圆形下拉 · `circle-chevron-left` 圆形后退 · `circle-chevron-right` 圆形右进 · `circle-chevron-up` 圆形收起 · `corner-down-left` 回车 · `corner-down-right` 右下拐角 · `corner-up-left` 左上拐角 · `corner-up-right` 右上拐角 · `download` 下载 · `expand` 放大 · `external-link` 外部链接 · `log-in` 登录 · `log-out` 退出登录 · `move` 移动 · `move-diagonal` 斜向调整 · `redo` 重做 · `rotate-ccw` 逆时针旋转 · `rotate-cw` 顺时针旋转 · `square-arrow-down` 方形下箭头 · `square-arrow-left` 方形左箭头 · `square-arrow-right` 方形右箭头 · `square-arrow-up` 方形上箭头 · `square-arrow-up-right` 方形右上箭头 · `sync` 同步 · `undo` 撤销 · `upload` 上传

## Symbols & Math (符号与数学)

`ampersand` 和号 · `approximately` 约等于 · `asterisk` 星号 · `copyright` 版权 · `divide` 除号 · `equal` 等于 · `exclamation-mark` 感叹号 · `function` 函数 · `gender-female` 女性 · `gender-male` 男性 · `greater-than` 大于 · `infinity` 无穷 · `integral` 积分 · `lambda` λ · `less-than` 小于 · `not-equal` 不等于 · `omega` Ω · `parentheses` 括号 · `peace` 和平 · `pi` 圆周率 · `plus-minus` 正负 · `question-mark` 问号 · `radical` 根号 · `section` 章节符 · `sigma` 求和 · `yin-yang` 太极

## Communication (沟通与消息)

`at-sign` 提及 · `bell` 铃铛 · `bell-check` 已提醒 · `bell-dot` 新通知 · `bell-off` 免打扰 · `bell-plus` 添加提醒 · `bell-ring` 响铃 · `broadcast` 广播 · `contact-book` 通讯录 · `dial-pad` 拨号盘 · `forward` 转发 · `hash` 话题 · `headset` 耳麦 · `inbox-arrow-down` 收件 · `languages` 翻译 · `mail` 邮件 · `mail-check` 邮件已读 · `mail-open` 已拆信件 · `mail-plus` 写邮件 · `mail-search` 搜索邮件 · `mail-x` 退信 · `mailbox` 邮箱 · `mails` 多封邮件 · `megaphone` 公告 · `megaphone-off` 关闭广播 · `message-circle` 聊天 · `message-circle-check` 消息已读 · `message-circle-heart` 点赞留言 · `message-circle-more` 正在输入 · `message-circle-plus` 发起聊天 · `message-circle-x` 删除消息 · `message-square` 留言 · `message-square-plus` 新建会话 · `message-square-text` 文字消息 · `messages-square` 会话 · `phone` 电话 · `phone-call` 通话中 · `phone-incoming` 来电 · `phone-off` 挂断 · `phone-outgoing` 去电 · `phone-plus` 新建通话 · `podcast` 播客 · `postcard` 明信片 · `radio-tower` 信号塔 · `reply` 回复 · `rotary-phone` 座机 · `rss` 订阅源 · `satellite-dish` 卫星天线 · `send` 发出 · `send-horizontal` 发送 · `share` 分享 · `share-2` 分享到 · `sticker` 贴纸 · `video-call` 视频通话 · `voicemail` 语音信箱 · `vote` 投票

## People (人物与角色)

`accessibility` 无障碍 · `alien` 外星人 · `astronaut` 宇航员 · `baby` 婴儿 · `chef` 厨师 · `child` 儿童 · `clap` 鼓掌 · `contact` 联系人 · `doctor` 医生 · `elder` 老人 · `family` 家庭 · `fist` 拳头 · `footprints` 脚印 · `ghost` 幽灵 · `hand` 手掌 · `hand-heart` 爱心 · `hand-raised` 举手 · `hand-wave` 挥手 · `handshake` 握手 · `heart` 喜欢 · `heart-off` 取消喜欢 · `id-badge` 工牌 · `id-card` 身份证 · `man` 男士 · `nurse` 护士 · `person-standing` 人物 · `person-walking` 步行 · `police-officer` 警察 · `pregnant` 孕妇 · `skull` 骷髅 · `thumbs-down` 点踩 · `thumbs-up` 点赞 · `user` 用户 · `user-check` 已认证用户 · `user-circle` 圆形头像 · `user-group` 群组 · `user-lock` 账号锁定 · `user-minus` 移除成员 · `user-pen` 编辑资料 · `user-plus` 添加成员 · `user-round` 个人 · `user-search` 查找用户 · `user-square` 方形头像 · `user-star` 重要联系人 · `user-tie` 商务人士 · `user-x` 禁用用户 · `users` 多人 · `users-round` 成员 · `woman` 女士 · `worker` 工人

## Emoji (表情)

`angry` 生气 · `confused` 困惑 · `cool` 酷 · `cry` 哭泣 · `frown` 难过 · `grin` 露齿笑 · `heart-eyes` 喜爱 · `kiss` 飞吻 · `laugh` 大笑 · `meh` 一般 · `sick` 不舒服 · `sleepy` 困倦 · `smile` 微笑 · `surprised` 惊讶 · `sweat` 尴尬 · `tears-of-joy` 笑哭 · `tongue` 吐舌 · `wink` 眨眼

## Fashion & Beauty (服饰与美妆)

`beanie` 毛线帽 · `boot` 靴子 · `bow-tie` 领结 · `cap` 棒球帽 · `crown` 皇冠 · `dress` 连衣裙 · `glasses` 眼镜 · `handbag` 手提包 · `hanger` 衣架 · `high-heel` 高跟鞋 · `hoodie` 卫衣 · `jacket` 夹克 · `lipstick` 口红 · `mirror` 化妆镜 · `mitten` 手套 · `nail-polish` 指甲油 · `necklace` 项链 · `pants` 裤子 · `perfume` 香水 · `ring` 戒指 · `scarf` 围巾 · `shirt` T 恤 · `skirt` 半身裙 · `slipper` 拖鞋 · `sneaker` 运动鞋 · `sock` 袜子 · `sunglasses` 墨镜 · `tie` 领带 · `top-hat` 礼帽

## Security (安全与权限)

`badge-verified` 认证 · `cctv` 监控 · `detective` 无痕模式 · `door-lock` 智能门锁 · `fingerprint` 指纹 · `firewall` 防火墙 · `handcuffs` 手铐 · `key` 钥匙 · `key-card` 房卡 · `keys` 钥匙串 · `lock` 锁 · `lock-keyhole` 锁孔 · `lock-keyhole-open` 锁孔解锁 · `lock-open` 解锁 · `passkey` 通行密钥 · `password` 密码 · `police-badge` 警徽 · `radar` 雷达 · `scan-eye` 虹膜识别 · `scan-face` 面容识别 · `shield` 盾牌 · `shield-alert` 安全警告 · `shield-bug` 漏洞防护 · `shield-check` 安全 · `shield-eye` 隐私保护 · `shield-half` 基础防护 · `shield-lock` 加密防护 · `shield-off` 防护关闭 · `shield-plus` 增强防护 · `shield-user` 用户保护 · `shield-x` 拦截 · `siren` 警报 · `two-factor` 双重验证 · `vault` 保险箱

## Devices (设备与硬件)

`action-camera` 运动相机 · `antenna` 天线 · `battery` 电池 · `battery-charging` 充电中 · `battery-full` 满电 · `battery-low` 低电量 · `battery-medium` 电量一半 · `battery-warning` 电池异常 · `bluetooth` 蓝牙 · `bluetooth-off` 蓝牙关闭 · `bot` 机器人 · `brick-phone` 大哥大 · `cable` 数据线 · `cast` 投屏 · `charger` 充电器 · `cpu` 芯片 · `crt-monitor` 老式显示器 · `desktop` 台式电脑 · `disc` 光盘 · `drawing-tablet` 数位板 · `drone` 无人机 · `e-reader` 电子书阅读器 · `earbuds` 无线耳机 · `ethernet-port` 网口 · `fax` 传真机 · `fitness-band` 运动手环 · `flip-phone` 翻盖手机 · `game-console` 掌上游戏机 · `gamepad` 游戏手柄 · `graphics-card` 显卡 · `handheld-console` 游戏掌机 · `hard-drive` 硬盘 · `hard-drive-download` 下载到硬盘 · `hub` 智能网关 · `joystick` 摇杆 · `keyboard` 键盘 · `laptop` 笔记本电脑 · `memory-stick` 内存条 · `modem` 调制解调器 · `monitor` 显示器 · `monitor-check` 屏幕正常 · `monitor-play` 屏幕播放 · `monitor-smartphone` 多端设备 · `mouse` 鼠标 · `music-player` 音乐播放器 · `nfc` 近场通信 · `paper-shredder` 碎纸机 · `phone-vibrate` 振动 · `plug` 插头 · `power` 电源 · `power-bank` 充电宝 · `power-strip` 排插 · `printer` 打印机 · `printer-3d` 3D 打印机 · `projector` 投影仪 · `projector-screen` 投影幕布 · `remote` 遥控器 · `retro-computer` 复古电脑 · `robot-vacuum` 扫地机器人 · `router` 路由器 · `save` 保存 · `scan-barcode` 扫条码 · `scan-qr` 扫二维码 · `scan-text` 识别文字 · `scanner` 扫描仪 · `sd-card` 存储卡 · `sensor` 传感器 · `server` 服务器 · `server-rack` 机柜 · `set-top-box` 机顶盒 · `signal` 信号 · `sim-card` SIM 卡 · `smart-display` 智能屏 · `smart-glasses` 智能眼镜 · `smart-plug` 智能插座 · `smart-speaker` 智能音箱 · `smartphone` 手机 · `smartphone-charging` 手机充电 · `stylus` 触控笔 · `tablet` 平板 · `tablet-smartphone` 多设备 · `thermostat` 温控器 · `tv` 电视 · `typewriter` 打字机 · `usb` U 盘 · `vr-headset` VR 眼镜 · `walkie-talkie` 对讲机 · `watch` 手表 · `webcam` 摄像头 · `wifi` 无线网 · `wifi-off` 断网 · `wireless-charger` 无线充电

## Media (影音与媒体)

`airplay` 无线投屏 · `aperture` 光圈 · `audio-lines` 声音条 · `audio-waveform` 声波 · `audiobook` 有声书 · `camcorder` 摄像机 · `camera` 相机 · `camera-off` 相机关闭 · `camera-plus` 添加照片 · `camera-retro` 胶片相机 · `camera-switch` 切换镜头 · `cassette-tape` 磁带 · `circle-pause` 暂停 · `circle-play` 播放 · `circle-stop` 停止 · `clapperboard` 场记板 · `drum` 鼓 · `eject` 弹出 · `equalizer` 均衡器 · `fast-forward` 快进 · `film` 胶片 · `film-reel` 电影胶盘 · `focus` 对焦 · `glasses-3d` 3D 眼镜 · `guitar` 吉他 · `headphones` 耳机 · `image` 图片 · `image-off` 无图片 · `image-plus` 添加图片 · `image-sparkle` AI 生图 · `images` 图库 · `jukebox` 点唱机 · `live` 直播 · `mic` 麦克风 · `mic-off` 麦克风关闭 · `mic-vocal` 手持麦克风 · `music` 音乐 · `music-2` 音符 · `music-library` 音乐库 · `music-score` 乐谱 · `pause` 暂停 · `photo-frame` 相框 · `piano` 钢琴 · `picture-in-picture` 画中画 · `play` 播放 · `play-pause` 播放暂停 · `playlist` 播放列表 · `polaroid` 拍立得 · `radio` 收音机 · `repeat` 循环播放 · `repeat-1` 单曲循环 · `rewind` 快退 · `saxophone` 萨克斯 · `screen-share` 屏幕共享 · `shuffle` 随机播放 · `skip-back` 上一首 · `skip-forward` 下一首 · `slideshow` 幻灯片 · `speaker` 音箱 · `square-play` 播放按钮 · `stop` 停止 · `subtitles` 字幕 · `theater` 戏剧 · `trumpet` 小号 · `turntable` 唱片机 · `video` 视频 · `video-library` 视频库 · `video-off` 关闭摄像头 · `vinyl` 黑胶唱片 · `violin` 小提琴 · `volume` 音量 · `volume-1` 小音量 · `volume-x` 静音

## Charts (图表与数据)

`activity` 活动 · `chart-area` 面积图 · `chart-area-stacked` 堆叠面积图 · `chart-bar` 柱状图 · `chart-bar-horizontal` 条形图 · `chart-bar-stacked` 堆叠条形图 · `chart-boxplot` 箱线图 · `chart-bubble` 气泡图 · `chart-candlestick` K 线图 · `chart-column-increasing` 增长柱状图 · `chart-column-stacked` 堆叠柱状图 · `chart-donut` 环形图 · `chart-funnel` 漏斗图 · `chart-gantt` 甘特图 · `chart-histogram` 直方图 · `chart-line` 折线图 · `chart-network` 关系图 · `chart-pie` 饼图 · `chart-radar` 雷达图 · `chart-sankey` 桑基图 · `chart-scatter` 散点图 · `chart-spline` 曲线图 · `chart-treemap` 矩形树图 · `chart-waterfall` 瀑布图 · `gauge` 仪表盘 · `heatmap` 热力图 · `presentation` 演示 · `trending-down` 下跌趋势 · `trending-up` 上涨趋势 · `trending-up-down` 涨跌波动

## Commerce & Finance (商业与金融)

`atm` 取款机 · `badge-percent` 优惠 · `banknote` 纸币 · `banknotes` 一叠钞票 · `barcode` 条形码 · `barcode-scanner` 扫码 · `basket` 购物篮 · `briefcase` 公文包 · `calculator` 计算器 · `cash-register` 收银机 · `coins` 硬币 · `coupon` 优惠券 · `credit-card` 银行卡 · `currency-bitcoin` 比特币 · `currency-dollar` 美元 · `currency-euro` 欧元 · `currency-exchange` 换汇 · `currency-pound` 英镑 · `currency-yuan` 人民币 · `gavel` 拍卖 · `gem` 钻石 · `gift` 礼物 · `gift-card` 礼品卡 · `hand-coins` 支付 · `hand-truck` 搬运车 · `invoice` 账单 · `landmark` 银行 · `membership-card` 会员卡 · `money-bag` 钱袋 · `package` 包裹 · `package-check` 已签收 · `package-open` 拆箱 · `percent` 百分比 · `piggy-bank` 存钱罐 · `qr-code` 二维码 · `receipt` 收据 · `scale` 天平 · `shopping-bag` 购物袋 · `shopping-cart` 购物车 · `shopping-cart-check` 已下单 · `shopping-cart-plus` 加入购物车 · `store` 商店 · `tag` 标签 · `tag-plus` 添加标签 · `tags` 多个标签 · `tip-jar` 打赏 · `wallet` 钱包 · `wallet-cards` 卡包

## Time (时间与日程)

`alarm-clock` 闹钟 · `alarm-clock-check` 闹钟已设 · `alarm-clock-off` 关闭闹钟 · `alarm-clock-plus` 添加闹钟 · `calendar` 日历 · `calendar-check` 已预约 · `calendar-clock` 日程时间 · `calendar-days` 月历 · `calendar-heart` 纪念日 · `calendar-minus` 移除日程 · `calendar-off` 无日程 · `calendar-plus` 新建日程 · `calendar-range` 日期范围 · `calendar-search` 查找日程 · `calendar-star` 重要日程 · `calendar-week` 周视图 · `calendar-x` 取消日程 · `clock` 时钟 · `clock-alert` 逾期 · `clock-check` 准时 · `clock-plus` 延长时间 · `clock-x` 已超时 · `history` 历史记录 · `hourglass` 沙漏 · `metronome` 节拍器 · `pomodoro` 番茄钟 · `stopwatch` 秒表 · `sundial` 日晷 · `time-zone` 时区 · `timer` 计时器 · `timer-off` 关闭计时 · `timer-reset` 重新计时 · `wristwatch` 手表

## Weather (天气)

`cloud` 云 · `cloud-check` 已同步 · `cloud-drizzle` 小雨 · `cloud-fog` 雾 · `cloud-hail` 冰雹 · `cloud-lightning` 雷阵雨 · `cloud-moon` 夜间多云 · `cloud-moon-rain` 夜间阵雨 · `cloud-off` 云端离线 · `cloud-rain` 雨 · `cloud-snow` 雪 · `cloud-sun` 多云 · `cloud-sun-rain` 晴转阵雨 · `droplet` 水滴 · `droplets` 水珠 · `haze` 雾霾 · `humidity` 湿度 · `hurricane` 台风 · `moon` 月亮 · `moon-star` 晴夜 · `rainbow` 彩虹 · `snowflake` 雪花 · `snowman` 雪人 · `sun` 太阳 · `sun-moon` 昼夜 · `sunrise` 日出 · `sunset` 日落 · `thermometer` 温度计 · `thermometer-snowflake` 低温 · `thermometer-sun` 高温 · `tornado` 龙卷风 · `umbrella` 雨伞 · `wind` 风 · `windsock` 风向袋 · `zap` 闪电

## Nature (自然与植物)

`acorn` 橡果 · `bamboo` 竹子 · `beehive` 蜂箱 · `birdhouse` 鸟屋 · `cactus` 仙人掌 · `cherry-blossom` 樱花 · `clover` 四叶草 · `desert` 沙漠 · `feather` 羽毛 · `firewood` 木柴 · `flame` 火焰 · `flower` 花 · `flower-lotus` 莲花 · `flower-tulip` 郁金香 · `island` 小岛 · `leaf` 叶子 · `maple-leaf` 枫叶 · `mountain` 山 · `mushroom` 蘑菇 · `pine-cone` 松果 · `planet` 星球 · `rose` 玫瑰 · `shell` 贝壳 · `sprout` 幼苗 · `stone` 石头 · `sunflower` 向日葵 · `tree` 树 · `tree-palm` 棕榈树 · `tree-pine` 松树 · `trees` 树林 · `volcano` 火山 · `waves` 海浪 · `wheat` 麦穗

## Animals (动物)

`bear` 熊 · `bee` 蜜蜂 · `bird` 小鸟 · `bone` 骨头 · `butterfly` 蝴蝶 · `cat` 猫 · `chicken` 鸡 · `cow` 牛 · `crab` 螃蟹 · `dinosaur` 恐龙 · `dog` 狗 · `dolphin` 海豚 · `dragon` 龙 · `duck` 鸭子 · `elephant` 大象 · `fish` 鱼 · `fox` 狐狸 · `frog` 青蛙 · `horse` 马 · `ladybug` 瓢虫 · `monkey` 猴子 · `octopus` 章鱼 · `owl` 猫头鹰 · `panda` 熊猫 · `paw` 爪印 · `penguin` 企鹅 · `pig` 猪 · `rabbit` 兔子 · `rat` 老鼠 · `sheep` 羊 · `snail` 蜗牛 · `snake` 蛇 · `spider` 蜘蛛 · `tiger` 老虎 · `turtle` 乌龟 · `whale` 鲸鱼

## Energy & Environment (能源与环保)

`carbon-footprint` 碳足迹 · `dam` 水坝 · `eco-bulb` 节能灯 · `electric-meter` 电表 · `electric-tower` 输电塔 · `nuclear-plant` 核电站 · `oil-barrel` 油桶 · `oil-pump` 抽油机 · `power-plant` 发电厂 · `recycle` 回收 · `solar-panel` 太阳能板 · `waste-sorting` 垃圾分类 · `wind-turbine` 风力发电

## Home & Life (家居与生活)

`air-conditioner` 空调 · `air-purifier` 空气净化器 · `armchair` 扶手椅 · `bath` 浴缸 · `bed` 床 · `bed-double` 双人床 · `bookshelf` 书架 · `brick-wall` 砖墙 · `broom` 扫帚 · `bucket` 水桶 · `candle` 蜡烛 · `chair` 椅子 · `coffee-machine` 咖啡机 · `comb` 梳子 · `cooking-pot` 锅 · `crib` 婴儿床 · `curtains` 窗帘 · `desk-lamp` 护眼灯 · `dishwasher` 洗碗机 · `door` 门 · `door-open` 开着的门 · `doorbell` 门铃 · `fan` 风扇 · `faucet` 水龙头 · `fence` 篱笆 · `fire-extinguisher` 灭火器 · `fireplace` 壁炉 · `floor-lamp` 落地灯 · `fridge` 冰箱 · `garage` 车库 · `hair-dryer` 吹风机 · `home` 首页 · `humidifier` 加湿器 · `iron` 熨斗 · `kettle` 水壶 · `lamp` 台灯 · `laundry-basket` 洗衣篮 · `light-switch` 开关 · `lightbulb` 灯泡 · `microwave` 微波炉 · `needle` 针线 · `office-chair` 办公椅 · `oven` 烤箱 · `pillow` 枕头 · `plant` 盆栽 · `range-hood` 油烟机 · `rice-cooker` 电饭煲 · `rocking-chair` 摇椅 · `rolling-pin` 擀面杖 · `sewing-machine` 缝纫机 · `shower` 淋浴 · `sink` 水槽 · `smart-bulb` 智能灯泡 · `smoke-alarm` 烟雾报警器 · `soap` 香皂 · `socket` 插座 · `sofa` 沙发 · `spatula` 锅铲 · `stairs` 楼梯 · `standing-desk` 升降桌 · `toaster` 烤面包机 · `toilet` 马桶 · `toothbrush` 牙刷 · `wardrobe` 衣柜 · `washing-machine` 洗衣机 · `water-heater` 热水器 · `window-frame` 窗户 · `yarn` 毛线

## Buildings & Places (建筑与场所)

`apartment` 公寓楼 · `barn` 谷仓 · `bench` 长椅 · `building` 楼房 · `building-office` 办公楼 · `cabin` 木屋 · `castle` 城堡 · `church` 教堂 · `cinema` 电影院 · `city` 城市 · `factory` 工厂 · `fire-station` 消防站 · `fountain` 喷泉 · `government` 政府大楼 · `hospital` 医院 · `hotel` 酒店 · `igloo` 冰屋 · `lighthouse` 灯塔 · `monument` 纪念碑 · `mosque` 清真寺 · `museum` 博物馆 · `pagoda` 宝塔 · `park` 公园 · `police-station` 警察局 · `post-office` 邮局 · `pyramid` 金字塔 · `restaurant` 餐厅 · `school` 学校 · `shopping-mall` 商场 · `skyscraper` 摩天楼 · `stadium` 体育场 · `temple` 寺庙 · `university` 大学 · `warehouse` 仓库 · `windmill` 风车磨坊

## Food & Drink (餐饮)

`apple` 苹果 · `avocado` 牛油果 · `baby-bottle` 奶瓶 · `banana` 香蕉 · `bao` 包子 · `beer` 啤酒 · `bottle` 水瓶 · `bread` 面包 · `broccoli` 西兰花 · `bubble-tea` 奶茶 · `burger` 汉堡 · `cake` 蛋糕 · `candy` 糖果 · `carrot` 胡萝卜 · `cheese` 奶酪 · `chef-hat` 厨师帽 · `cherry` 樱桃 · `chocolate-bar` 巧克力 · `chopsticks` 筷子 · `cocktail` 鸡尾酒 · `coffee` 咖啡 · `cookie` 饼干 · `corn` 玉米 · `croissant` 可颂 · `cup-soda` 汽水杯 · `donut` 甜甜圈 · `drumstick` 鸡腿 · `dumpling` 饺子 · `egg` 鸡蛋 · `egg-fried` 煎蛋 · `fries` 薯条 · `glass-water` 一杯水 · `grape` 葡萄 · `hot-dog` 热狗 · `hot-pot` 火锅 · `ice-cream` 冰淇淋 · `ice-pop` 冰棍 · `juice` 果汁 · `lemon` 柠檬 · `lollipop` 棒棒糖 · `milk` 牛奶 · `muffin` 纸杯蛋糕 · `mug` 马克杯 · `noodles` 拉面 · `orange` 橙子 · `pancake` 松饼 · `peach` 桃子 · `pear` 梨 · `pepper` 辣椒 · `pizza` 披萨 · `popcorn` 爆米花 · `rice-bowl` 米饭 · `salad` 沙拉 · `salt-shaker` 调料瓶 · `sandwich` 三明治 · `shrimp` 虾 · `soup` 汤 · `strawberry` 草莓 · `sushi` 寿司 · `teacup` 茶 · `tomato` 番茄 · `utensils` 刀叉 · `watermelon` 西瓜 · `wine` 葡萄酒 · `wok` 炒锅

## Celebration (节日与庆祝)

`balloon` 气球 · `birthday-cake` 生日蛋糕 · `bow` 蝴蝶结 · `bunting` 彩旗 · `candy-cane` 拐杖糖 · `champagne` 香槟 · `cheers` 干杯 · `chinese-lantern` 灯笼 · `christmas-tree` 圣诞树 · `disco-ball` 迪斯科球 · `dragon-boat` 龙舟 · `easter-egg` 彩蛋 · `firecracker` 鞭炮 · `fireworks` 烟花 · `heart-arrow` 一箭穿心 · `mooncake` 月饼 · `ornament` 彩球 · `party-hat` 派对帽 · `party-popper` 庆祝 · `pumpkin` 南瓜灯 · `red-envelope` 红包 · `wedding-rings` 婚戒 · `wreath` 花环 · `zongzi` 粽子

## Travel & Maps (旅行与地图)

`anchor` 锚 · `beach-umbrella` 遮阳伞 · `binoculars` 望远镜 · `boarding-pass` 登机牌 · `bridge` 桥 · `campfire` 篝火 · `compass` 指南针 · `concierge-bell` 服务铃 · `directions` 路线指引 · `ferris-wheel` 摩天轮 · `fire-hydrant` 消防栓 · `globe` 地球 · `hiking-boot` 登山靴 · `hot-spring` 温泉 · `lantern` 营灯 · `lifebuoy` 救生圈 · `location-arrow` 当前位置 · `luggage` 行李箱 · `map` 地图 · `map-pin` 定位 · `map-pin-check` 已到达 · `map-pin-off` 定位关闭 · `map-pin-plus` 添加地点 · `map-pin-search` 搜索地点 · `map-pin-x` 删除地点 · `map-pinned` 已定位 · `navigation` 导航 · `parking` 停车场 · `passport` 护照 · `picnic-table` 野餐桌 · `road` 道路 · `roller-coaster` 过山车 · `route` 路线 · `signpost` 路牌 · `sleeping-bag` 睡袋 · `street-lamp` 路灯 · `summit-flag` 登顶 · `swimming-pool` 泳池 · `tent` 帐篷 · `thermos` 保温杯 · `ticket` 票 · `tickets` 多张票 · `traffic-light` 红绿灯 · `waypoints` 途经点

## Transport (交通与出行)

`bicycle` 自行车 · `bulldozer` 推土机 · `bus` 公交车 · `bus-front` 公交车正面 · `bus-stop` 公交站 · `cable-car` 缆车 · `camper-van` 房车 · `car` 汽车 · `car-front` 汽车正面 · `car-key` 车钥匙 · `car-wash` 洗车 · `construction` 施工 · `crane` 起重机 · `elevator` 电梯 · `escalator` 扶梯 · `ev-charger` 充电桩 · `excavator` 挖掘机 · `fire-truck` 消防车 · `forklift` 叉车 · `fuel` 加油 · `garbage-truck` 垃圾车 · `gas-can` 油桶 · `gas-station` 加油站 · `helicopter` 直升机 · `high-speed-train` 高铁 · `hot-air-balloon` 热气球 · `kayak` 皮划艇 · `moped` 电动车 · `motorcycle` 摩托车 · `parachute` 降落伞 · `plane` 飞机 · `plane-landing` 降落 · `plane-takeoff` 起飞 · `police-car` 警车 · `rocket` 火箭 · `sailboat` 帆船 · `scooter` 滑板车 · `ship` 轮船 · `ship-wheel` 船舵 · `speedboat` 快艇 · `steering-wheel` 方向盘 · `submarine` 潜水艇 · `subway` 地铁 · `taxi` 出租车 · `tire` 轮胎 · `toll-booth` 收费站 · `tow-truck` 清障车 · `tractor` 拖拉机 · `traffic-cone` 路锥 · `trailer` 拖车 · `train` 火车 · `tram` 有轨电车 · `truck` 货车 · `van` 厢式货车

## Tools (工具与维修)

`anvil` 铁砧 · `axe` 斧头 · `chainsaw` 电锯 · `clamp` 夹钳 · `crop` 裁剪 · `drill` 电钻 · `duct-tape` 胶带 · `flashlight` 手电筒 · `glue` 胶水 · `hammer` 锤子 · `hard-hat` 安全帽 · `ladder` 梯子 · `magnet` 磁铁 · `mallet` 木槌 · `multimeter` 万用表 · `nail` 钉子 · `nut-bolt` 螺栓螺母 · `paint-bucket` 油漆桶 · `paint-roller` 滚筒刷 · `paintbrush` 画笔 · `palette` 调色板 · `pen-tool` 钢笔工具 · `pickaxe` 镐 · `pipette` 吸管 · `pliers` 钳子 · `rake` 耙子 · `ruler` 尺子 · `saw` 手锯 · `scissors` 剪刀 · `screwdriver` 螺丝刀 · `shovel` 铁锹 · `soldering-iron` 电烙铁 · `spirit-level` 水平仪 · `spray-can` 喷漆罐 · `tape-measure` 卷尺 · `toolbox` 工具箱 · `triangle-ruler` 三角尺 · `trowel` 抹刀 · `utility-knife` 美工刀 · `wand` 魔法棒 · `watering-can` 洒水壶 · `wheelbarrow` 独轮车 · `wrench` 扳手

## Development (开发与代码)

`api` API 接口 · `binary` 二进制 · `blocks` 模块 · `braces` 花括号 · `brackets` 方括号 · `brain-circuit` AI 模型 · `bug` 缺陷 · `bug-off` 无缺陷 · `circuit-board` 电路板 · `cloud-server` 云服务器 · `cluster` 集群 · `code` 代码 · `code-xml` 标签代码 · `component` 组件 · `container` 容器 · `cube` 立方体 · `database` 数据库 · `database-check` 数据已校验 · `database-plus` 新建数据库 · `database-search` 查询数据 · `database-x` 删除数据库 · `git-branch` 分支 · `git-commit` 提交 · `git-compare` 对比 · `git-fork` 复刻 · `git-merge` 合并 · `git-pull-request` 合并请求 · `git-pull-request-closed` 关闭合并请求 · `git-pull-request-draft` 合并请求草稿 · `git-tag` 版本标签 · `inspect` 检查元素 · `layers` 图层 · `logs` 日志 · `milestone` 里程碑 · `network` 网络 · `pipeline` 流水线 · `puzzle` 插件 · `regex` 正则表达式 · `sitemap` 站点地图 · `terminal` 终端 · `variable` 变量 · `webhook` Webhook · `workflow` 工作流

## Science (科学与实验)

`atom` 原子 · `bacteria` 细菌 · `beaker` 烧杯 · `biohazard` 生物危害 · `black-hole` 黑洞 · `bunsen-burner` 酒精灯 · `cell` 细胞 · `comet` 彗星 · `dna` DNA · `flask` 锥形瓶 · `fossil` 化石 · `galaxy` 星系 · `microscope` 显微镜 · `molecule` 分子 · `orbit` 行星轨道 · `petri-dish` 培养皿 · `prism` 棱镜 · `radiation` 辐射 · `robot-arm` 机械臂 · `satellite` 卫星 · `solar-system` 太阳系 · `telescope` 望远镜 · `test-tube` 试管 · `test-tubes` 试管架 · `ufo` 飞碟 · `virus` 病毒

## Education (教育与学习)

`abacus` 算盘 · `award` 奖章 · `backpack` 书包 · `book` 书 · `book-bookmark` 书签 · `book-open` 打开的书 · `book-stack` 一摞书 · `book-text` 书籍 · `crayon` 蜡笔 · `desk-globe` 地球仪 · `drawing-compass` 圆规 · `exam` 试卷 · `graduation-cap` 学士帽 · `lectern` 讲台 · `online-class` 网课 · `pencil-case` 笔袋 · `pencil-ruler` 文具 · `protractor` 量角器 · `school-bell` 上课铃 · `school-bus` 校车 · `student` 学生 · `teacher` 老师 · `whiteboard` 白板

## Health (健康与医疗)

`ambulance` 救护车 · `bandage` 创可贴 · `blood-drop` 血液 · `blood-pressure` 血压计 · `brain` 大脑 · `crutch` 拐杖 · `ear` 耳朵 · `eye-dropper` 滴眼液 · `face-mask` 口罩 · `first-aid` 急救包 · `hand-wash` 洗手 · `heart-pulse` 心率 · `hospital-bed` 病床 · `hospital-cross` 医院 · `inhaler` 吸入器 · `iv-drip` 输液 · `lungs` 肺 · `mental-health` 心理健康 · `mortar-pestle` 中药 · `ointment` 药膏 · `pill` 胶囊 · `pill-bottle` 药瓶 · `pills` 药品 · `prescription` 处方 · `sanitizer` 消毒液 · `scalpel` 手术刀 · `stethoscope` 听诊器 · `syringe` 注射器 · `test-kit` 检测试剂 · `thermometer-medical` 体温计 · `tooth` 牙齿 · `weight-scale` 体重秤 · `wheelchair` 轮椅 · `x-ray` X 光片

## Sports & Fitness (运动与健身)

`american-football` 橄榄球 · `badminton` 羽毛球 · `barbell` 杠铃 · `baseball` 棒球 · `basketball` 篮球 · `bow-arrow` 射箭 · `bowling` 保龄球 · `boxing-glove` 拳击手套 · `climbing` 攀岩 · `dumbbell` 哑铃 · `fishing-rod` 钓鱼 · `golf-flag` 高尔夫 · `helmet` 头盔 · `hockey` 冰球 · `ice-skate` 滑冰 · `jersey` 球衣 · `jump-rope` 跳绳 · `kettlebell` 壶铃 · `medal` 奖牌 · `ping-pong` 乒乓球 · `podium` 领奖台 · `punching-bag` 沙袋 · `racing-flag` 方格旗 · `roller-skate` 轮滑 · `running` 跑步 · `scoreboard` 记分牌 · `skateboard` 滑板 · `ski` 滑雪 · `soccer-ball` 足球 · `surfboard` 冲浪 · `swimming` 游泳 · `target` 靶心 · `tennis-ball` 网球 · `trophy` 奖杯 · `volleyball` 排球 · `whistle` 哨子 · `yoga` 瑜伽

## Games & Toys (游戏与娱乐)

`arcade-machine` 街机 · `billiards` 台球 · `chess-king` 国际象棋 · `chess-knight` 国际象棋马 · `chess-pawn` 国际象棋兵 · `claw-machine` 抓娃娃机 · `crystal-ball` 水晶球 · `dice` 骰子 · `go-stones` 围棋 · `kite` 风筝 · `mahjong` 麻将 · `playing-cards` 扑克牌 · `poker-chip` 筹码 · `potion` 药水 · `puzzle-cube` 魔方 · `sword` 剑 · `teddy-bear` 玩具熊 · `tic-tac-toe` 井字棋 · `toy-brick` 积木 · `toy-robot` 玩具机器人 · `treasure-chest` 宝箱

## Shapes (基础几何)

`blob` 不规则形 · `circle` 圆形 · `circle-dashed` 虚线圆 · `circle-half` 半填充圆 · `cone` 圆锥 · `cross` 十字形 · `cylinder` 圆柱 · `diamond` 菱形 · `hexagon` 六边形 · `octagon` 八边形 · `oval` 椭圆 · `parallelogram` 平行四边形 · `pentagon` 五边形 · `polygon` 多边形 · `rectangle` 横向矩形 · `rectangle-vertical` 竖向矩形 · `semicircle` 半圆 · `shapes` 形状 · `sphere` 球体 · `spiral` 螺旋 · `square` 正方形 · `square-dashed` 虚线框 · `trapezoid` 梯形 · `triangle` 三角形
