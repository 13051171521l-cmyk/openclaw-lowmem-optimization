# OpenClaw Low-Memory Optimization Guide

[English](#english) | [中文](#中文)

---

<a name="english"></a>
## English

A practical memory optimization solution for running OpenClaw on resource-constrained servers.

### Problem

- OpenClaw context tokens accumulate up to 200k by default
- Local vector models (e.g., OpenViking) require 8GB+ RAM
- Need long-term memory + context compression with limited resources

### Target Environment

| Resource | Minimum |
|----------|---------|
| RAM | 2GB |
| CPU | 2 cores |
| GPU | Not required |
| Disk | 10GB+ |

### Solution Architecture

```
┌─────────────────────────────────────────────────────┐
│                   OpenClaw Gateway                   │
├─────────────────────────────────────────────────────┤
│  Context Pruning    │  Compaction    │  MemOS Cloud │
│  (Short-term)       │  (Mid-term)    │  (Long-term) │
└─────────────────────────────────────────────────────┘
```

### Quick Start

1. **Apply the optimized config**
   ```bash
   cp config/openclaw-lowmem.json ~/.openclaw/openclaw.json
   ```

2. **Install MemOS Cloud plugin**
   ```bash
   cd ~/.openclaw
   npm install @memtensor/memos-cloud-openclaw-plugin@latest
   ```

3. **Get MemOS API Key**
   - Visit: https://memos-dashboard.openmem.net/cn/apikeys/
   - Add to `~/.openclaw/.env`:
     ```
     MEMOS_API_KEY="mpg-your-key-here"
     ```

4. **Install turn-based compaction plugin (optional)**
   ```bash
   cp -r plugins/turn-compaction ~/.openclaw/extensions/
   ```

5. **Restart OpenClaw**
   ```bash
   openclaw gateway restart
   ```

### Results

| Metric | Before | After |
|--------|--------|-------|
| Context Usage | 180k+ (90%) | 30-50k (15-25%) |
| Memory Pressure | High | Low |
| Long-term Memory | None | MemOS Cloud |
| Local Dependencies | - | No vector model needed |

### When to Use

- ✅ Low-spec cloud servers (2GB RAM)
- ✅ No GPU environment
- ✅ Need long-term memory with limited resources
- ✅ Data privacy is not a primary concern

### When NOT to Use

- ❌ Fully local deployment required
- ❌ Strict data privacy requirements
- ❌ Need high-precision semantic retrieval

---

<a name="中文"></a>
## 中文

适用于低配服务器的 OpenClaw 内存优化方案。

### 问题背景

- OpenClaw 默认配置下，上下文 token 会持续累积至 200k
- 本地向量模型（如 OpenViking）需要 8GB+ 内存
- 需要在有限资源下实现长期记忆 + 上下文压缩

### 目标环境

| 资源 | 最低配置 |
|------|---------|
| 内存 | 2GB |
| CPU | 2核 |
| GPU | 不需要 |
| 硬盘 | 10GB+ |

### 方案架构

```
┌─────────────────────────────────────────────────────┐
│                   OpenClaw Gateway                   │
├─────────────────────────────────────────────────────┤
│  Context Pruning    │  Compaction    │  MemOS Cloud │
│  (短期清理)          │  (中期压缩)     │  (长期记忆)   │
└─────────────────────────────────────────────────────┘
```

### 快速开始

1. **应用优化配置**
   ```bash
   cp config/openclaw-lowmem.json ~/.openclaw/openclaw.json
   ```

2. **安装 MemOS Cloud 插件**
   ```bash
   cd ~/.openclaw
   npm install @memtensor/memos-cloud-openclaw-plugin@latest
   ```

3. **获取 MemOS API Key**
   - 访问: https://memos-dashboard.openmem.net/cn/apikeys/
   - 添加到 `~/.openclaw/.env`:
     ```
     MEMOS_API_KEY="mpg-your-key-here"
     ```

4. **安装轮次压缩插件（可选）**
   ```bash
   cp -r plugins/turn-compaction ~/.openclaw/extensions/
   ```

5. **重启 OpenClaw**
   ```bash
   openclaw gateway restart
   ```

### 优化效果

| 指标 | 优化前 | 优化后 |
|------|--------|--------|
| 上下文占用 | 180k+ (90%) | 30-50k (15-25%) |
| 内存压力 | 高 | 低 |
| 长期记忆 | 无 | MemOS Cloud |
| 本地依赖 | - | 无需向量模型 |

### 适用场景

- ✅ 低配云服务器（2GB RAM）
- ✅ 无 GPU 环境
- ✅ 需要长期记忆但资源有限
- ✅ 对数据隐私要求不高（使用云端存储）

### 不适用场景

- ❌ 需要完全本地化部署
- ❌ 对数据隐私要求极高
- ❌ 需要高精度语义检索（本方案检索能力弱于 OpenViking）

---

## Configuration Details

See [docs/configuration.md](docs/configuration.md) for detailed explanation.

## License

MIT

## Author

**yxcj**

## Date

2026-03-03

## Contributing

Issues and PRs are welcome!

## Acknowledgments

- [OpenClaw](https://github.com/openclaw/openclaw)
- [MemOS Cloud](https://memos-dashboard.openmem.net)
