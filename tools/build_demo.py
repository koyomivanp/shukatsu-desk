"""desk/dashboard.html から、架空のデータで動くデモ（docs/demo/index.html）を作る。

    python tools/build_demo.py
"""
from pathlib import Path

root = Path(__file__).resolve().parent.parent
desk = (root / "desk" / "dashboard.html").read_text(encoding="utf-8")

head = """<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="description" content="就活デスクのデモ。架空のデータで画面をさわれます">
<style>
  [hidden] { display: none !important; }
  body { margin: 0; }
  .demo-bar { background: #9a6a12; color: #fff; font: 600 13px/1.6 "Zen Kaku Gothic New", "Hiragino Sans", "Yu Gothic", sans-serif; text-align: center; padding: 6px 12px; }
  .demo-bar a { color: #fff; }
</style>
<script src="demo-data.js"></script>
</head>
<body>
<div class="demo-bar">デモです。会社・予定はすべて架空で、押しても何も送られません（閉じると元に戻ります）。<a href="https://github.com/koyomivanp/shukatsu-desk">入れ方はこちら</a></div>
"""

out = root / "docs" / "demo" / "index.html"
out.write_text(head + desk + "\n</body>\n</html>\n", encoding="utf-8")
print("wrote", out.relative_to(root))
