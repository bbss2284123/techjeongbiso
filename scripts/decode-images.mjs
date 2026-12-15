// GitHub MCP 발행 경로는 바이너리를 올릴 수 없어, 본문 그림을 image-sources/ 아래 .b64 텍스트로 두고 빌드 전에 public/으로 복원한다.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

function restore(from, to) {
  if (!existsSync(from)) return;
  mkdirSync(to, { recursive: true });
  for (const entry of readdirSync(from, { withFileTypes: true })) {
    const src = path.join(from, entry.name);
    if (entry.isDirectory()) {
      restore(src, path.join(to, entry.name));
    } else if (entry.name.endsWith(".b64")) {
      const dest = path.join(to, entry.name.slice(0, -4));
      writeFileSync(dest, Buffer.from(readFileSync(src, "utf8").trim(), "base64"));
      console.log(`이미지 복원: ${dest}`);
    }
  }
}

restore("image-sources/posts", "public/posts");
