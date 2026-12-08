"""Original sound design for the Arquivo Oculto case files (no third-party audio).

Uso: python3 hypit/tools/sons.py <pasta_saida> <segundos_do_drone>
Gera todos os efeitos usados pelo dossie (cada caso usa os que quiser).
"""
import sys
import wave
from pathlib import Path

import numpy as np

SR = 44100
rng = np.random.default_rng(1948)


def save(path, x, stereo_width=0.0):
    x = np.asarray(x, dtype=np.float64)
    peak = np.max(np.abs(x)) or 1.0
    x = x / peak * 0.89
    if stereo_width:
        d = int(SR * 0.011)
        r = np.concatenate([np.zeros(d), x[:-d]])
        st = np.stack([x, x * (1 - stereo_width) + r * stereo_width], axis=1)
    else:
        st = np.stack([x, x], axis=1)
    data = (st * 32767).astype("<i2").tobytes()
    with wave.open(str(path), "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(data)


def t(sec):
    return np.arange(int(SR * sec)) / SR


def lowpass_fast(x, cutoff):
    # Two box filters in a row: a cheap, smooth low-pass (numpy only).
    k = max(1, int(SR / (cutoff * 2.2)))
    kernel = np.ones(k) / k
    y = np.convolve(x, kernel, mode="same")
    return np.convolve(y, kernel, mode="same")


def env(n, attack, release):
    e = np.ones(n)
    a = max(1, int(SR * attack))
    r = max(1, int(SR * release))
    e[:a] = np.linspace(0, 1, a)
    e[-r:] *= np.exp(-np.linspace(0, 6, r))
    return e


def drone(seconds):
    tt = t(seconds)
    lfo = 0.5 + 0.5 * np.sin(2 * np.pi * tt / 11.0)
    x = (
        0.55 * np.sin(2 * np.pi * 55.0 * tt)
        + 0.40 * np.sin(2 * np.pi * 55.35 * tt + 1.3)
        + 0.30 * np.sin(2 * np.pi * 82.4 * tt) * (0.6 + 0.4 * lfo)
        + 0.12 * np.sin(2 * np.pi * 110.2 * tt + 0.4) * lfo
        + 0.07 * np.sin(2 * np.pi * 164.8 * tt) * (1 - lfo)
    )
    brown = np.cumsum(rng.normal(0, 1, tt.size))
    brown = brown - lowpass_fast(brown, 2.0)
    brown = lowpass_fast(brown, 300) / (np.max(np.abs(brown)) or 1)
    x = x + 0.9 * brown
    # A distant, slow two-note motif every eight seconds (original, minor second).
    for k, start in enumerate(np.arange(3.0, seconds - 4, 8.0)):
        f = 329.6 if k % 2 == 0 else 349.2
        n = int(SR * 3.5)
        s = int(SR * start)
        tone = np.sin(2 * np.pi * f * t(3.5)) + 0.4 * np.sin(2 * np.pi * f * 2.01 * t(3.5))
        x[s : s + n] += 0.05 * tone * env(n, 0.6, 2.8)
    fade = int(SR * 0.4)
    x[:fade] *= np.linspace(0.6, 1, fade)
    return x


def whoosh():
    n = int(SR * 0.55)
    noise = rng.normal(0, 1, n)
    sweep = np.linspace(0, 1, n)
    a = lowpass_fast(noise, 900) * np.sin(np.pi * sweep) ** 2
    b = (noise - lowpass_fast(noise, 2500)) * np.sin(np.pi * np.clip(sweep * 1.3 - 0.2, 0, 1)) ** 3
    return a + 0.35 * b


def stamp():
    tt = t(0.45)
    body = np.sin(2 * np.pi * (95 * tt - 60 * tt**2)) * np.exp(-tt * 14)
    click = rng.normal(0, 1, tt.size) * np.exp(-tt * 90)
    paper = lowpass_fast(rng.normal(0, 1, tt.size), 3000) * np.exp(-tt * 30)
    return 1.0 * body + 0.5 * click + 0.4 * paper


def boom():
    tt = t(2.2)
    sub = np.sin(2 * np.pi * (60 * tt - 9 * tt**2)) * np.exp(-tt * 1.8)
    hit = lowpass_fast(rng.normal(0, 1, tt.size), 500) * np.exp(-tt * 6)
    return sub + 0.6 * hit


def key_click(scale=1.0):
    tt = t(0.06)
    c = rng.normal(0, 1, tt.size) * np.exp(-tt * 160)
    thock = np.sin(2 * np.pi * 180 * scale * tt) * np.exp(-tt * 70)
    return 0.6 * c + 0.5 * thock


def typing(seconds, rate):
    n = int(SR * seconds)
    x = np.zeros(n)
    pos = 0.0
    while True:
        s = int(pos * SR)
        if s >= n - int(SR * 0.07):
            break
        k = key_click(rng.uniform(0.8, 1.25)) * rng.uniform(0.6, 1.0)
        x[s : s + k.size] += k
        pos += rng.uniform(0.6, 1.4) / rate
    return x


def snip():
    x = np.zeros(int(SR * 0.35))
    for start, f in ((0.0, 3200), (0.12, 2600)):
        tt = t(0.05)
        c = np.sin(2 * np.pi * f * tt) * np.exp(-tt * 120) + 0.6 * rng.normal(0, 1, tt.size) * np.exp(-tt * 200)
        s = int(SR * start)
        x[s : s + c.size] += c
    return x


def riser():
    tt = t(1.6)
    f = 120 * (2 ** (tt * 2.2))
    phase = 2 * np.pi * np.cumsum(f) / SR
    tone = np.sin(phase) * (tt / 1.6) ** 2
    noise = (rng.normal(0, 1, tt.size)) * (tt / 1.6) ** 3
    noise = noise - lowpass_fast(noise, 1500)
    return 0.6 * tone + 0.5 * noise


def chime():
    tt = t(1.4)
    return (np.sin(2 * np.pi * 659.3 * tt) + 0.5 * np.sin(2 * np.pi * 987.8 * tt) + 0.25 * np.sin(2 * np.pi * 1318.5 * tt)) * np.exp(-tt * 3.2)


def dial():
    x = np.zeros(int(SR * 1.2))
    for i in range(7):
        k = key_click(1.6) * 0.8
        s = int(SR * (0.45 + i * 0.075))
        x[s : s + k.size] += k
    ratchet = rng.normal(0, 1, int(SR * 0.4)) * 0.15
    x[: ratchet.size] += lowpass_fast(ratchet, 2500)
    return x


def bloop():
    # Very low, loud, rising sweep (an original take on an ultra-low ocean sound).
    tt = t(2.6)
    f = 38 * (2 ** (tt * 0.9))
    phase = 2 * np.pi * np.cumsum(f) / SR
    e = np.minimum(1, tt / 0.25) * np.exp(-np.maximum(0, tt - 1.6) * 3.5)
    body = np.sin(phase) + 0.45 * np.sin(2 * phase) + 0.2 * np.sin(3 * phase)
    rumble = lowpass_fast(rng.normal(0, 1, tt.size), 120) * 6
    return (body + 0.5 * rumble) * e


def sonar():
    tt = t(1.8)
    ping = np.sin(2 * np.pi * 1180 * tt) * np.exp(-tt * 3.4)
    echo = np.zeros_like(ping)
    d = int(SR * 0.42)
    echo[d:] = 0.3 * ping[:-d]
    return ping + echo


def crack():
    # Ice cracking: dense crackle bursts plus a low groan.
    n = int(SR * 1.6)
    x = np.zeros(n)
    for _ in range(140):
        s = int(rng.uniform(0, 0.9) ** 1.6 * SR)
        k = key_click(rng.uniform(0.5, 2.5)) * rng.uniform(0.3, 1.0)
        x[s : s + k.size] += k[: max(0, min(k.size, n - s))]
    tt = t(1.6)
    groan = np.sin(2 * np.pi * (70 * tt - 12 * tt**2)) * np.exp(-tt * 2.2)
    return x + 0.9 * groan


def gavel():
    x = np.zeros(int(SR * 0.9))
    for start, g in ((0.0, 1.0), (0.32, 0.8)):
        tt = t(0.35)
        knock = (np.sin(2 * np.pi * 210 * tt) + 0.6 * np.sin(2 * np.pi * 520 * tt)) * np.exp(-tt * 38)
        knock += 0.5 * rng.normal(0, 1, tt.size) * np.exp(-tt * 160)
        s = int(SR * start)
        x[s : s + tt.size] += g * knock
    return x


def bars():
    # Cell door: metallic clank and a short ring.
    tt = t(1.3)
    ring = sum(np.sin(2 * np.pi * f * tt) * np.exp(-tt * d) for f, d in ((220, 4), (447, 5), (893, 7), (1530, 9)))
    clank = lowpass_fast(rng.normal(0, 1, tt.size), 2500) * np.exp(-tt * 40)
    return 0.5 * ring + clank


def main():
    out = Path(sys.argv[1])
    seconds = float(sys.argv[2])
    out.mkdir(parents=True, exist_ok=True)
    save(out / "drone.wav", drone(seconds), 0.6)
    save(out / "whoosh.wav", whoosh(), 0.5)
    save(out / "stamp.wav", stamp())
    save(out / "boom.wav", boom(), 0.3)
    save(out / "typing.wav", typing(3.4, 13), 0.2)
    save(out / "typing-short.wav", typing(0.9, 13), 0.2)
    save(out / "snip.wav", snip())
    save(out / "riser.wav", riser(), 0.5)
    save(out / "chime.wav", chime(), 0.5)
    save(out / "dial.wav", dial())
    save(out / "bloop.wav", bloop(), 0.4)
    save(out / "sonar.wav", sonar(), 0.6)
    save(out / "crack.wav", crack(), 0.5)
    save(out / "gavel.wav", gavel(), 0.2)
    save(out / "bars.wav", bars(), 0.3)


if __name__ == "__main__":
    main()
