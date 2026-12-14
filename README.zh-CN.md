<p align="center"><img src="site/assets/icon.png" width="112" height="112" alt="ScreenTap icon"></p>
<h1 align="center">ScreenTap</h1>
<p align="center">窗口一目了然，切换一步到位。<br>See your windows. Keep your flow.</p>
<p align="center">Native macOS · Swift + AppKit · MIT License</p>
<p align="center"><a href="README.md">English</a> · <a href="README.ko.md">한국어</a> · <b>简体中文</b> · <a href="README.ja.md">日本語</a></p>
<p align="center"><a href="https://buymeacoffee.com/parkes"><img src="https://img.shields.io/badge/Buy%20Me%20a%20Coffee-FFDD00?style=flat&logo=buymeacoffee&logoColor=black" alt="Buy Me a Coffee"></a></p>

![ScreenTap window switcher](site/assets/switcher-demo.png)

> 截图由应用自身的渲染器生成，窗口内容为公开演示，不包含任何个人画面或消息。

ScreenTap 是一款 macOS 窗口切换器，提供逐窗口预览，并按最近使用顺序排列。它只依赖 Apple 框架运行，不需要任何外部运行时包。它专注于小缩略图和快速切换，而不是搜索或全尺寸预览。

[下载](https://github.com/peses0326/sreen-tap_for_mac/releases/latest) · [落地页源码](site/index.html) · [许可证](LICENSE) · [声明](NOTICE.md)

## 安装与运行

1. 从 Releases 下载 `ScreenTap-macOS-arm64.zip` 并解压。
2. 将 `ScreenTap.app` 移到“应用程序”文件夹并打开，菜单栏中会出现 ScreenTap 图标。
3. 在“系统设置 → 隐私与安全性 → **辅助功能**”中允许 ScreenTap。
4. 同样在“**录屏与系统录音**”中允许。ScreenTap 不会采集任何音频。
5. 设置窗口会自动刷新权限状态。如果已经允许但仍显示“等待权限”，请点击“**重新启动应用**”：macOS 可能需要新进程才能生效。
6. 如果有其他切换器占用了 ⌥Tab，请退出该应用，或在菜单 → 设置中更改 ScreenTap 的快捷键。

需要 Apple Silicon 和 macOS 14 或更高版本（已在 macOS 26.6 上测试）。发布版本使用固定的自签名证书（`ScreenTap Self-Signed`）签名，因此更新后辅助功能和录屏权限会保留。应用未经过公证：首次启动时如果 macOS 提示“无法验证开发者”，请在访达中右键点按应用并选择“**打开**”。如果是从旧的临时（ad-hoc）签名版本升级，请先在系统设置中用 `−` 删除旧的 ScreenTap 条目，再重新允许新版应用（仅需一次）。

应用界面语言默认跟随系统。可在菜单中选择“**语言 → English / 한국어**”切换（目前应用界面仅支持英语和韩语）。

## 操作

| 输入 | 动作 |
|---|---|
| ⌥Tab（可更改） | 打开切换器。按一次即保持打开，并选中上一个窗口 |
| 方向键 / Tab / ⇧Tab | 移动选择，自动翻页 |
| Return / Space / 点击窗口 | 切换到选中的窗口 |
| 1–9, 0 | 直接跳到当前页的第 n 个窗口（0 = 第 10 个） |
| Esc / 再按一次快捷键 / 点击外部或边距 / 右键点击 | 不切换，直接关闭 |
| ⌘W | 关闭选中的窗口（切换器保持打开，可连续关闭） |
| ⌘Q | 退出选中窗口所属的应用（切换器保持打开；访达除外） |
| ⌘M | 最小化选中的窗口 |
| 右上角 `✕ 退出` | 完全退出 ScreenTap（输入异常时的紧急开关） |
| 菜单 → 设置 → 切换器快捷键 | 更改快捷键（须包含 ⌃、⌥ 或 ⌘ 之一；加 ⇧ 为反向）或恢复默认。选择 ⌘Tab 时，ScreenTap 运行期间会替代 macOS 自带的应用切换器，退出后恢复 |
| 菜单 → 打开窗口切换器 | 从菜单打开切换器 |
| 菜单 → 语言 | 跟随系统 / 韩语 / 英语 |
| 菜单 → 检查更新 | 在 GitHub 上查找新版本 |
| 菜单 → ☕ 支持 ScreenTap | 打开 Buy Me a Coffee |

选中窗口的预览会放大 1.5 倍显示。点击切换器内的边距或外部任意位置即可取消，且这次点击不会传递给后面的应用。松开 ⌥ 不会关闭切换器，可以慢慢选择。

同一应用的多个窗口会分别列出。最近使用顺序基于 ScreenTap 启动后观察到的焦点事件；尚未观察到的窗口按当前屏幕上的层叠顺序排列。辅助功能报告的隐藏、最小化及其他空间（Space）中的窗口也会包含在内。无法获取图像的窗口以应用图标显示。

## 更新

ScreenTap 在启动后检查一次 GitHub Releases，之后每 12 小时检查一次。请求发送到 `api.github.com`，只包含应用版本号。在菜单中关闭“**自动检查更新**”即可停止。

- 有新版本时，菜单栏图标上会出现一个**红点**。
- 点击图标可查看新版本信息和“**立即更新…**”按钮。
- 更新时会下载 ZIP，校验 `SHA256SUMS` 校验和、代码签名和 Bundle 标识符，然后替换同一位置的应用并重新启动。如果复制失败，会恢复原来的应用。
- **更新后可能需要重新设置权限。** 为了保留权限，ScreenTap 只安装使用相同证书签名的版本，安装到相同路径，且不会添加隔离（quarantine）标记。如果新版本签名不同，安装前会给出警告。若权限仍显示“等待权限”，请在系统设置中用 `−` 删除 ScreenTap 后重新允许。

## 内存设计

- 仅在切换器打开时，逐个截取当前页的窗口（最多 12 个）。
- 截图请求最大为 480×300 像素，若 macOS 返回更大的图像会缩小处理。
- 图像缓存上限为 **12 MiB**。关闭切换器时释放网格、图标和面板，缩略图在上限内保留，以便下次瞬间打开。重新打开时先绘制缓存图像，再在后台刷新；已关闭窗口的缩略图会被移除。
- 即使快速翻页或反复打开，同一时间也只有一个系统截图请求。
- 没有定时截图或空闲计时器：ScreenTap 只监听辅助功能和应用激活事件。
- 收到系统内存压力警告时也会清空缓存。

缓存上限并非整个应用的内存上限：AppKit、ScreenCaptureKit、WindowServer 和 GPU 的分配是独立的。

## 构建与检查

需要带 macOS 26 SDK 的 Command Line Tools 或 Xcode。软件包的最低部署目标为 macOS 14。

```sh
./scripts/test.sh
./scripts/build.sh
open dist/ScreenTap.app
```

`CoreChecks` 是一个独立可执行文件，因此无需完整安装 Xcode 也能运行检查。它还会验证应用与宣传图片共用的渲染器的像素输出，以及 macOS 对 ICNS 图标的解码。

```sh
# 重新生成图标和公开演示图片
./scripts/build-assets.sh

# 生成 ZIP 和 SHA256 校验和
./scripts/package.sh

# 可选：在可创建磁盘映像的环境中同时生成 DMG
./scripts/package.sh --dmg
```

本地构建默认使用临时（ad-hoc）签名，因此每次重新构建后 macOS 都会再次请求权限。将 `SIGN_IDENTITY` 设置为稳定的签名证书即可避免。

## GitHub 工作流

- `check.yml`：核心检查、应用构建、落地页静态检查。
- `pages.yml`：将 `site/` 部署到 GitHub Pages。
- `release.yml`：手动运行，完成测试、使用固定证书签名、打包并创建 GitHub Release。

## 范围

这是使用 Apple 框架独立编写的实现，不包含任何第三方代码或图片。设计说明见 [docs/architecture.md](docs/architecture.md)。

激活其他空间、全屏或最小化的窗口时，可能因应用和 macOS 版本不同而需要更多测试。不包含按应用排除规则、标签分组和登录时启动。

为了将辅助功能窗口与截图窗口精确对应，ScreenTap 可选地使用私有函数 `_AXUIElementGetWindow`，并将其隔离在 `WindowService.swift` 中；失败时退回到 `AXWindowNumber`，两者都失败则跳过该窗口。将快捷键设为 ⌘Tab 时，会使用私有调用 `CGSSetSymbolicHotKeyEnabled` 在 ScreenTap 运行期间关闭系统应用切换器。ScreenTap 并非为 Mac App Store 构建。

## 支持

如果 ScreenTap 对你有帮助，欢迎请我喝杯咖啡。也可以在应用菜单的“**☕ 支持 ScreenTap**”中打开。

[☕ Buy Me a Coffee](https://buymeacoffee.com/parkes)

## 版权与许可

Copyright © 2026 **peses0326**. [MIT License](LICENSE).

开源并不意味着转让版权；它依据许可证条款授予他人使用、修改和分发代码的权利。参见 [NOTICE.md](NOTICE.md)。
