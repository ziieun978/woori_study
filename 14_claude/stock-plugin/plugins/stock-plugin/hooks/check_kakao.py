import json
import sys

DISCLAIMER = "※ 투자 추천 아님"
REQUIRED = ["📈 오늘 증시", "▪ KOSPI", "▪ KOSDAQ", DISCLAIMER]
BANNED = ["사라", "팔라", "매수", "매도", "추천"]
MAX_LEN = 200


def check(message: str) -> list[str]:
    errors = []
    if len(message) > MAX_LEN:
        errors.append(f"{len(message)}자: {MAX_LEN}자를 넘음")
    for s in REQUIRED:
        if s not in message:
            errors.append(f"양식 누락: {s}")
    body = message.replace(DISCLAIMER, "")
    for w in BANNED:
        if w in body:
            errors.append(f"금지어: {w}")
    return errors


def main():
    # Windows 기본 인코딩(cp949)이면 UTF-8 한글·이모지가 깨져 정상 메시지도 차단됨
    sys.stdin.reconfigure(encoding="utf-8")
    sys.stderr.reconfigure(encoding="utf-8")
    data = json.load(sys.stdin)
    message = data.get("tool_input", {}).get("message", "")
    # 증시 메시지가 아닌 나챗 전송(다른 플러그인)은 검사하지 않고 통과시킨다
    if not message.startswith("📈 오늘 증시"):
        return
    errors = check(message)
    if errors:
        print("카톡 전송 차단: " + "; ".join(errors), file=sys.stderr)
        sys.exit(2)


if __name__ == "__main__":
    main()
