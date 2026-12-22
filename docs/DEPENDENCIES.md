# 外部契約（正本ポインタ）

このリポジトリは Capability Atlas の製品実装を持つ。検査エンジン・判断OS・運用SSOTの正本は外部に置き、ここへ複製しない。

| 契約 | 正本 | この repo での扱い |
|---|---|---|
| Fractal Decision Ecosystem（FDE） | [nexus-ai-2045/fractal-decision-ecosystem](https://github.com/nexus-ai-2045/fractal-decision-ecosystem) | 判断OSのポインタのみ。第二フレームワークを発明しない |
| engineering-brain | [nexus-ai-2045/engineering-brain](https://github.com/nexus-ai-2045/engineering-brain) | run / research / closeout / PR packet 組立に使う。散文で保証を偽らない |
| nexus-management-os / nexus_ai | メインライン ops / SSOT | 第二SSOTをこの repo に作らない |
| github-ops | 既存の GitHub 運用契約（独立リポジトリ名ではない） | 新しい comment-resolution プロトコルを追加しない |

## ローカル実行入口

```bash
npm run verify
npm run smoke:ops
```

GitHub Actions の必須チェック `all-green` は、`.github/workflows/ci.yml` の `verify` が成功した時だけ成功する。

## 保証しないこと

- CI の成功は merge・public・visibility 変更の承認ではない。
- FDE ポインタは判断軸の縮約参考であり、この repo 内に FDE runtime を同梱しない。
- Capability Atlas の `npm run smoke:ops` は計画証跡のみで、candidate 操作は実行しない。
