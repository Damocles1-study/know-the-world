# 认识世界

**[打开九卷目录](https://damocles1-study.github.io/know-the-world/)** · [从一杯奶茶读起](https://damocles1-study.github.io/know-the-world/#/v1/oppcost) · [试做 12 道自测](https://damocles1-study.github.io/know-the-world/#/v9/quiz) · [离线源码](https://github.com/Damocles1-study/know-the-world/archive/refs/heads/main.zip)

一本从日常选择出发的中文电子书。可以按卷读，也可以搜一个词，沿着相关词条继续读下去。九卷共 108 个条目，包含图表、自测和清单。

[![机会成本词条，把一天里的时间分给几件不同的事](docs-preview/screen.jpg)](https://damocles1-study.github.io/know-the-world/#/v1/oppcost)

*排两小时队能换一杯免费奶茶。图里的两小时如果留出来，你最想拿去做什么？*

## 如果已经排了一个半小时呢

这次只剩半小时。打开词条末尾的「延伸」，找「沉没成本」。最初要不要来，和现在要不要留下，可以有不同的答案。

[![检索成本，几个卷里的相关词条出现在一起](docs-preview/search.jpg)](https://damocles1-study.github.io/know-the-world/#/v1/oppcost)

*按 `/` 或 `⌘K`，输入「成本」。标题、英文名、摘要和关键词都能匹配。用方向键选中，回车或点击就能直接落到正文。*

## 读过以后试着判断

[最后一卷](https://damocles1-study.github.io/know-the-world/#/v9)把前面讲过的场景变成十二道选择题。先选一个自己会采取的动作，再看解释。自测完成后还可以打开[停手清单](https://damocles1-study.github.io/know-the-world/#/v9/selfcheck)，检查自己漏掉了哪些问题。

[![第一道题选择后，页面并列标出原选项、参考项和解析](docs-preview/quiz.jpg)](https://damocles1-study.github.io/know-the-world/#/v9/quiz)

*答错也能保留当次选择。回看解释，再决定需要补读哪个概念。案例与清单只供学习，不能代替对具体情况的核实。*

## 不联网也能翻卷

解压源码后保留 `assets` 和 `content`，双击 `index.html`。左右方向键切卷，右上「随机」优先选未读条目。已读状态保存在当前浏览器，换设备不会自动同步。

[使用与扩展手册](HANDBOOK.md)保留了条目格式和图表类型。页面依次载入每卷的 JavaScript 文件，按链接中的卷号和条目标识定位。内容整理和界面实现有 AI 协助。

[实测脚本](tests/browser.cjs)核对条目标识、点击与键盘搜索、全部 12 道题的反馈以及清单计数。若要复跑，先执行 `python3 -m http.server 8080 --bind 127.0.0.1`。

在有 Node.js 和 Chrome 的独立测试副本中，可安装 `playwright` 复查交互。下面两条命令需要保持本地服务运行。

```sh
npm install --no-save --package-lock=false playwright
node tests/browser.cjs
```
