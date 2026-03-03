# Configuration Details

## Context Pruning

```json
"contextPruning": {
  "mode": "cache-ttl",
  "ttl": "5m",
  "keepLastAssistants": 2
}
```

| Parameter | Value | Description |
|-----------|-------|-------------|
| `mode` | `cache-ttl` | Time-based cleanup mode |
| `ttl` | `5m` | Tool call results older than 5 minutes are automatically cleaned up |
| `keepLastAssistants` | `2` | Keep only the last 2 complete conversation rounds |

**Why these values?**
- 5 minutes is enough for most follow-up questions
- Keeping 2 rounds preserves immediate context without bloat
- Tool results (often large) are cleaned aggressively

## Compaction

```json
"compaction": {
  "mode": "default",
  "maxHistoryShare": 0.25,
  "targetTokens": 40000,
  "memoryFlush": {
    "enabled": true,
    "softThresholdTokens": 30000
  }
}
```

| Parameter | Value | Description |
|-----------|-------|-------------|
| `mode` | `default` | More aggressive than `safeguard` mode |
| `maxHistoryShare` | `0.25` | History can use at most 25% of context window |
| `targetTokens` | `40000` | Target token count after compaction |
| `softThresholdTokens` | `30000` | Start compaction when exceeding 30k tokens |

**Why these values?**
- 30k soft threshold triggers early, preventing runaway growth
- 40k target leaves headroom for new content
- 25% history share ensures system prompts and recent content have priority

## MemOS Cloud

Cloud-based long-term memory storage and retrieval.

### How it works

1. **Storage**: After each conversation, important facts are extracted and stored in the cloud
2. **Retrieval**: Before each response, relevant memories are fetched and injected into context
3. **No local model**: Uses MemOS cloud API, no local embedding model required

### Setup

1. Get API key from https://memos-dashboard.openmem.net/cn/apikeys/
2. Add to `~/.openclaw/.env`:
   ```
   MEMOS_API_KEY="mpg-your-key-here"
   ```

## Turn-based Compaction Plugin

Optional plugin that triggers compaction based on conversation turns.

### Why?

OpenClaw's built-in compaction only triggers on token threshold. This plugin adds:
- Compaction every N turns (default: 3)
- OR condition with token threshold (either triggers compaction)

### Configuration

Edit `plugins/turn-compaction/index.js`:

```javascript
const TURNS_THRESHOLD = 3; // Change this value as needed
```

## Tuning Tips

### For even lower memory usage

```json
"contextPruning": {
  "ttl": "2m",
  "keepLastAssistants": 1
},
"compaction": {
  "maxHistoryShare": 0.15,
  "targetTokens": 20000,
  "softThresholdTokens": 15000
}
```

### For better context retention

```json
"contextPruning": {
  "ttl": "15m",
  "keepLastAssistants": 4
},
"compaction": {
  "maxHistoryShare": 0.4,
  "targetTokens": 60000,
  "softThresholdTokens": 50000
}
```

## Comparison with Other Solutions

| Solution | RAM Required | Long-term Memory | Accuracy | Privacy |
|----------|-------------|------------------|----------|---------|
| This guide | 2GB | ✅ (Cloud) | Medium | Low |
| OpenViking Bridge | 8GB+ | ✅ (Local) | High | High |
| Default OpenClaw | 2GB | ❌ | N/A | High |

Choose based on your priorities:
- **Low resources + need memory** → This guide
- **High accuracy + privacy** → OpenViking Bridge
- **Simple setup** → Default OpenClaw
