import re
import json
from datetime import datetime
INPUT_FILE = "hianhem.txt"
OUTPUT_FILE = "hianhem.js"

def parse_blocks(text):
    blocks = [b.strip() for b in text.split("Ơ") if b.strip()]
    parsed = []

    for b in blocks:
        match = re.search(r"—\s*([0-9/,\s:APMapm]+)", b)
        if not match:
            continue

        raw_time = match.group(1).strip()

        # đổi mm/dd/yy -> dd/mm/yyyy
        dt = datetime.strptime(raw_time, "%m/%d/%y, %I:%M %p")
        time_str = dt.strftime("%d/%m/%Y")

        after_time = b.split(match.group(0), 1)[-1].strip()

        lines = after_time.splitlines()
        lines = [ln.strip() for ln in lines if ln.strip() and ln.strip().lower() != "image"]

        content = "\n".join(lines).strip()

        parsed.append({
            "time": time_str,
            "content": content
        })

    return parsed


def main():
    with open(INPUT_FILE, "r", encoding="utf-8") as f:
        text = f.read()

    data = parse_blocks(text)

    # Tạo nội dung file js
    js_content = "export const messages = " + json.dumps(data, ensure_ascii=False, indent=2) + ";\n"

    with open(OUTPUT_FILE, "w", encoding="utf-8") as f:
        f.write(js_content)

    print(f"Đã tạo file {OUTPUT_FILE}")

if __name__ == "__main__":
    main()
