# watch_loss.py — 학습 중 loss 그래프 실시간 보기 (관찰 도구, 수정 없이 실행만)
# 사용: 터미널 1 → python train.py   /   터미널 2 → python watch_loss.py
# 원리: Ultralytics 가 epoch 이 끝날 때마다 runs/classify/<이름>/results.csv 에 한 줄씩 추가
#       → 이 스크립트가 3초마다 다시 읽어 그래프를 새로 그린다. 창을 닫으면 종료.
# 특정 결과를 보려면: python watch_loss.py runs/classify/train2/results.csv

import csv
import glob
import os
import sys

import matplotlib.pyplot as plt

REFRESH = 3  # 몇 초마다 다시 읽을지


def find_csv():
    if len(sys.argv) > 1:
        return sys.argv[1]
    files = glob.glob("runs/classify/**/results.csv", recursive=True)
    return max(files, key=os.path.getmtime) if files else None  # 가장 최근 학습


def read_csv(path):
    epochs, train, val = [], [], []
    with open(path, newline="", encoding="utf-8") as f:
        for row in csv.DictReader(f):
            row = {k.strip(): v.strip() for k, v in row.items()}
            epochs.append(int(float(row["epoch"])))
            train.append(float(row["train/loss"]))
            val.append(float(row["val/loss"]))
    return epochs, train, val


def draw(ax, path):
    epochs, train, val = read_csv(path)
    ax.clear()
    ax.set_title("Training vs Validation Loss", fontweight="bold")
    ax.set_xlabel("Epoch")
    ax.set_ylabel("Loss")
    ax.grid(alpha=0.3)
    if not epochs:
        return
    ax.plot(epochs, train, color="#38bdf8", lw=2.5, label="Train Loss")
    ax.plot(epochs, val, color="#f472b6", lw=2.5, label="Val Loss")

    # val loss 최저 epoch = best.pt 가 저장되는 시점
    i = val.index(min(val))
    best = epochs[i]
    ax.scatter([best], [val[i]], color="#facc15", s=90, zorder=5)
    ax.axvline(best, color="#facc15", ls="--", lw=1.2)
    ax.annotate(f"best ≈ epoch {best}", (best, val[i]), textcoords="offset points",
                xytext=(8, 10), color="#b45309", fontweight="bold")

    # best 이후에도 학습이 이어지고 val 이 올랐다면 → 과적합 의심 구간
    if i < len(val) - 1 and val[-1] > val[i]:
        ax.axvspan(best, epochs[-1], color="#f472b6", alpha=0.12, label="Overfitting?")

    ax.legend(loc="upper right")
    ax.text(0.01, 0.02, f"epoch {epochs[-1]}  ·  {path}", transform=ax.transAxes,
            fontsize=8, color="gray")


def main():
    print("학습 시작 대기 중… (results.csv 가 생기면 그래프가 열립니다)")
    path = find_csv()
    while path is None:
        plt.pause(REFRESH)
        path = find_csv()
    print(f"관찰 중: {path}  (창을 닫으면 종료)")

    fig, ax = plt.subplots(figsize=(8, 5))
    while plt.fignum_exists(fig.number):
        try:
            draw(ax, path)
        except (KeyError, ValueError, OSError):
            pass  # 파일을 쓰는 도중이면 다음 차례에 다시 읽음
        if os.environ.get("WATCH_ONCE"):  # 확인용: 한 번 그리고 저장 후 종료
            fig.savefig(os.environ["WATCH_ONCE"])
            return
        plt.pause(REFRESH)
        newest = find_csv()  # 새 학습(train2 …)을 시작하면 따라감
        if newest and len(sys.argv) == 1:
            path = newest


if __name__ == "__main__":
    main()
