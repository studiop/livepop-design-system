#!/usr/bin/env python3
"""LivePop Design System — token generator.

Single source of truth for every value in the system.
Run:  python3 scripts/build_tokens.py
Writes:
  tokens/*.json            W3C DTCG token files (원본)
  build/tokens.css         CSS custom properties
  build/tailwind.preset.js Tailwind preset
  build/tokens.ts          TypeScript constants
  build/figma-payload.json Data used to sync Figma variables & styles
"""
import json, math, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PREFIX = "lp"

# ---------------------------------------------------------------- color math
def _s2l(c):
    c /= 255
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4

def _l2s(c):
    c = max(0, min(1, c))
    return 12.92 * c if c <= 0.0031308 else 1.055 * c ** (1 / 2.4) - 0.055

def hex2oklch(h):
    r, g, b = [_s2l(int(h[i:i + 2], 16)) for i in (1, 3, 5)]
    l = 0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b
    m = 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b
    s = 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b
    l, m, s = [x ** (1 / 3) for x in (l, m, s)]
    L = 0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s
    a = 1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s
    bb = 0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s
    return L, math.hypot(a, bb), math.degrees(math.atan2(bb, a)) % 360

def _oklch2rgb(L, C, H):
    a = C * math.cos(math.radians(H)); b = C * math.sin(math.radians(H))
    l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3
    m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3
    s = (L - 0.0894841775 * a - 1.2914855480 * b) ** 3
    return (4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
            -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
            -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s)

def oklch2hex(L, C, H):
    out = lambda rgb: any(x < -1e-4 or x > 1 + 1e-4 for x in rgb)
    rgb = _oklch2rgb(L, C, H)
    if out(rgb):
        lo, hi = 0, C
        for _ in range(30):
            mid = (lo + hi) / 2
            if out(_oklch2rgb(L, mid, H)): hi = mid
            else: lo = mid
        rgb = _oklch2rgb(L, lo, H)
    return "#" + "".join(f"{round(_l2s(x) * 255):02X}" for x in rgb)

STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]

def ramp(base, dark, anchor):
    """Scale that keeps `base` at `anchor` and `dark` at 950 untouched."""
    Lb, Cb, Hb = hex2oklch(base); Ld, Cd, Hd = hex2oklch(dark)
    idx = STEPS.index(anchor); out = {}
    for i, st in enumerate(STEPS):
        if st == anchor: out[st] = base; continue
        if st == 950: out[st] = dark; continue
        if i < idx:
            t = i / idx; L = 0.985 + (Lb - 0.985) * t
            C = Cb * max(0.06, (1 - L) / (1 - Lb)) ** 0.75; H = Hb
        else:
            t = (i - idx) / (10 - idx); L = Lb + (Ld - Lb) * t
            C = Cb + (Cd - Cb) * t ** 1.6
            dh = ((Hd - Hb + 180) % 360) - 180; H = Hb + dh * t ** 1.5
        out[st] = oklch2hex(L, C, H)
    return out

def mix(a, b, t):
    A, B = hex2oklch(a), hex2oklch(b)
    dh = ((B[2] - A[2] + 180) % 360) - 180
    return oklch2hex(A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + dh * t)

def darken(h, L=0.24):
    _, C, H = hex2oklch(h)
    return oklch2hex(L, C * 0.45, H)

# ------------------------------------------------------------- primitives
BRAND = {  # 브랜드 가이드 원본 — 절대 변경 금지
    "lime": ("#C5F655", "#0C1B04", 300),   # Pop Lime / Lime Black
    "aqua": ("#7DFAF3", "#0D2322", 300),   # Aqua Blue / Aqua Black
    "pink": ("#F969B3", "#2B111E", 500),   # Live Pink / Pink Black
}
FEEDBACK = {  # 일반 상태 색상 (브랜드 외)
    "red": "#F04A4A",
    "amber": "#F5A524",
    "green": "#22A55B",
}

palette = {}
for name, (base, dark, anchor) in BRAND.items():
    palette[name] = ramp(base, dark, anchor)
for name, base in FEEDBACK.items():
    palette[name] = ramp(base, darken(base), 500)

# Neutral — 가이드 그레이 4종 고정 (Light Gray 100 / Gray 500 / Dark Gray 700 / Lime Black 950)
G0, G100, G500, G700, G950 = "#FFFFFF", "#F0F2EE", "#73796F", "#3D4538", "#0C1B04"
palette["neutral"] = {
    0: G0, 50: mix(G0, G100, .5), 100: G100,
    200: mix(G100, G500, .22), 300: mix(G100, G500, .45), 400: mix(G100, G500, .72),
    500: G500, 600: mix(G500, G700, .5), 700: G700,
    800: mix(G700, G950, .35), 900: mix(G700, G950, .68), 950: G950,
}

# Alpha overlays (영상 위 배지, 딤 처리)
ALPHA = {
    "dark": ("#0C1B04", [4, 8, 16, 24, 40, 64, 80]),
    "light": ("#FFFFFF", [8, 16, 24, 40, 64, 80, 92]),
    "black": ("#000000", [24, 56]),  # neutral dim/scrim behind sheets and on video — never green-tinted
}

SPACING = [0, 2, 4, 6, 8, 10, 12, 16, 20, 24, 28, 32, 40, 48, 56, 64, 72, 80, 96, 120, 160]
BLUR = {"glass": 40, "progressive": 80}  # glass: translucent surfaces · progressive: gradient blur behind bottom UI on video

# --- Motion
def spring_linear(zeta=0.55, settle=6.2, n=48):
    """CSS linear() samples of an under-damped spring step response (0 -> 1)."""
    import math
    w = settle / zeta; wd = w * math.sqrt(1 - zeta ** 2)
    pts = []
    for i in range(n + 1):
        t = i / n
        y = 1 - math.exp(-zeta * w * t) * (math.cos(wd * t) + zeta * w / wd * math.sin(wd * t))
        pts.append(f"{y:.4f}")
    pts[-1] = "1"
    return "linear(" + ", ".join(pts) + ")"

EASE = {
    "out": "cubic-bezier(0.23, 1, 0.32, 1)",        # enter / exit, press
    "in-out": "cubic-bezier(0.77, 0, 0.175, 1)",     # on-screen movement
    "drawer": "cubic-bezier(0.32, 0.72, 0, 1)",      # bottom sheet (iOS-like)
    "pop": "cubic-bezier(0.25, 0.8, 0.35, 1)",       # brand guide: symbol pop overshoot
    "rise": "cubic-bezier(0.16, 1, 0.3, 1)",         # brand guide: LIVE letters rise
    "spring": spring_linear(0.65, 6.2),              # release with a light bounce (damping 0.65, ~7% overshoot)
    "glide": spring_linear(0.82, 7.5),               # tab indicator slide (tiny settle)
}
DURATION = {"press": 120, "fast": 160, "base": 240, "slow": 400, "spring": 700, "glide": 650, "sheet": 500}

RADIUS = {"none": 0, "xs": 4, "sm": 6, "md": 8, "field-sm": 10, "lg": 12, "xl": 16, "2xl": 20, "3xl": 24, "4xl": 32, "5xl": 40, "full": 999}
BORDER = {"none": 0, "thin": 1, "default": 1.5, "thick": 2}

# ------------------------------------------------------------- semantic color
P = lambda ref: ref  # readability
SEMANTIC = {
    # background
    "bg/default":        P("neutral/0"),
    "bg/subtle":         P("neutral/50"),
    "bg/muted":          P("neutral/100"),
    "bg/muted-hover":    P("neutral/200"),
    "bg/muted-pressed":  P("neutral/300"),
    "bg/emphasis":       P("neutral/200"),
    "bg/inverse":        P("neutral/950"),
    "bg/inverse-hover":  P("neutral/900"),
    "bg/inverse-pressed": P("neutral/800"),
    "bg/disabled":       P("neutral/100"),
    "bg/disabled-inverse": P("alpha/light/8"),   # disabled fill on dark surfaces
    "bg/brand":          P("lime/300"),
    "bg/brand-hover":    P("lime/400"),
    "bg/brand-pressed":  P("lime/500"),
    "bg/brand-subtle":   P("lime/50"),
    "bg/aqua":           P("aqua/300"),
    "bg/aqua-subtle":    P("aqua/50"),
    "bg/pink":           P("pink/500"),
    "bg/pink-subtle":    P("pink/50"),
    "bg/overlay":        P("alpha/dark/40"),
    "bg/overlay-strong": P("alpha/dark/64"),
    "bg/overlay-pressed": P("alpha/dark/80"),
    "bg/dim":            P("alpha/black/56"),
    "bg/scrim":          P("alpha/black/24"),
    "bg/glass":          P("alpha/light/80"),
    "bg/glass-inverse":  P("alpha/dark/40"),
    # text
    "text/primary":      P("neutral/950"),
    "text/secondary":    P("neutral/600"),
    "text/tertiary":     P("neutral/500"),
    "text/placeholder":  P("neutral/400"),
    "text/disabled":     P("neutral/300"),
    "text/inverse":      P("neutral/0"),
    "text/brand":        P("lime/700"),
    "text/brand-inverse": P("lime/300"),   # neon on dark (bg/inverse) surfaces
    "text/inverse-secondary": P("alpha/light/64"),
    "text/on-lime":      P("lime/950"),
    "text/on-aqua":      P("aqua/950"),
    "text/on-pink":      P("pink/950"),
    "text/error":        P("red/600"),
    "text/success":      P("green/600"),
    "text/warning":      P("amber/700"),
    # icon
    "icon/primary":      P("neutral/950"),
    "icon/secondary":    P("neutral/500"),
    "icon/disabled":     P("neutral/300"),
    "icon/inverse":      P("neutral/0"),
    "icon/on-lime":      P("lime/950"),
    "icon/brand":        P("lime/600"),
    "icon/brand-inverse": P("lime/300"),   # neon on dark surfaces
    # border
    "border/default":    P("neutral/200"),
    "border/subtle":     P("neutral/100"),
    "border/strong":     P("neutral/400"),
    "border/inverse":    P("neutral/950"),
    "border/brand-inverse": P("lime/300"),
    "border/on-image":   P("neutral/0"),
    "border/active":     P("neutral/950"),
    "border/brand":      P("lime/500"),
    "border/focus":      P("lime/600"),
    "border/error":      P("red/500"),
    # status (live commerce)
    "status/live":           P("lime/300"),
    "status/on-live":        P("lime/950"),
    "status/upcoming":       P("pink/200"),
    "status/on-upcoming":    P("pink/950"),
    "status/replay":         P("neutral/0"),
    "status/on-replay":      P("neutral/950"),
    # depth (3D press shadow under buttons)
    "depth/brand":           P("lime/600"),
    "depth/inverse":         P("alpha/black/56"),
    "depth/neutral":         P("neutral/400"),
    # feedback
    "feedback/error":          P("red/500"),
    "feedback/error-subtle":   P("red/50"),
    "feedback/warning":        P("amber/500"),
    "feedback/warning-subtle": P("amber/50"),
    "feedback/success":        P("green/500"),
    "feedback/success-subtle": P("green/50"),
    "feedback/info":           P("aqua/600"),
    "feedback/info-subtle":    P("aqua/50"),
}

def scopes_for(name):
    g = name.split("/")[0]
    if g == "bg" or g == "status" or g == "feedback":
        return ["FRAME_FILL", "SHAPE_FILL"] if not name.split("/")[1].startswith("on-") else ["TEXT_FILL", "SHAPE_FILL"]
    if g == "text": return ["TEXT_FILL"]
    if g == "icon": return ["SHAPE_FILL", "STROKE_COLOR"]
    if g == "border": return ["STROKE_COLOR"]
    return []

# ------------------------------------------------------------- typography
NIKKEI = "PP Nikkei Journal"   # Ultrabold
PRET = "Pretendard"
TYPE = []  # (name, family, weight, size, lineHeightPx, letterSpacing%, case) — line height is always an integer px
for n, s, lh in [("2xl", 96, 80), ("xl", 72, 60), ("lg", 56, 48), ("md", 48, 40), ("sm", 40, 34), ("xs", 32, 28), ("2xs", 24, 22)]:
    TYPE.append((f"Display/{n}", NIKKEI, "Ultrabold", s, lh, 3, "UPPER"))
for n, s, lhpx in [("h1", 32, 40), ("h2", 28, 36), ("h3", 24, 32), ("h4", 20, 28)]:
    TYPE.append((f"Heading/{n}", PRET, "SemiBold", s, lhpx, -2, "ORIGINAL"))
for n, s, lhpx in [("lg", 18, 26), ("md", 16, 24), ("sm", 14, 20)]:
    TYPE.append((f"Title/{n}", PRET, "SemiBold", s, lhpx, -1.5, "ORIGINAL"))
for n, s, lhpx in [("lg", 17, 26), ("md", 15, 22), ("sm", 14, 20), ("xs", 13, 19)]:  # body ≥ 140%
    for w in ["Regular", "Medium", "SemiBold"]:
        TYPE.append((f"Body/{n}/{w}", PRET, w, s, lhpx, -1, "ORIGINAL"))
for n, s, lhpx in [("lg", 16, 16), ("md", 14, 14), ("sm", 12, 12)]:  # labels 100% (single line only)
    TYPE.append((f"Label/{n}", PRET, "SemiBold", s, lhpx, -0.5, "ORIGINAL"))
TYPE.append(("Label/overline", PRET, "SemiBold", 11, 11, 7, "UPPER"))
for n, s, lhpx in [("md", 12, 16), ("sm", 11, 14)]:
    TYPE.append((f"Caption/{n}", PRET, "Medium", s, lhpx, 0, "ORIGINAL"))

WEIGHT = {"Regular": 400, "Medium": 500, "SemiBold": 600, "Bold": 700, "Ultrabold": 800}

# ------------------------------------------------------------- effects
SHADOW_BASE = "#0C1B04"
SHADOWS = {  # name: [(y, blur, spread, alpha%)] — 2 layers: tight contact + soft ambient (Lime Black tint)
    "xs": [(1, 2, 0, 8), (2, 6, 0, 4)],
    "sm": [(1, 2, 0, 6), (4, 12, -2, 8)],
    "md": [(2, 4, -1, 6), (10, 24, -6, 10)],
    "lg": [(4, 8, -2, 6), (18, 40, -10, 12)],
    "xl": [(6, 12, -4, 8), (28, 64, -16, 14)],
    "2xl": [(8, 16, -6, 10), (40, 96, -24, 18)],
}

# ============================================================= writers
def hexrgb(h): return [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]

def prim_all():
    out = {}
    for fam, steps in palette.items():
        for st, hx in steps.items():
            out[f"{fam}/{st}"] = {"hex": hx}
    for fam, (hx, steps) in ALPHA.items():
        for a in steps:
            out[f"alpha/{fam}/{a}"] = {"hex": hx, "alpha": a / 100}
    return out

PRIM = prim_all()

def css_name(path): return f"--{PREFIX}-" + path.replace("/", "-")

def css_value(p):
    v = PRIM[p]
    if "alpha" in v:
        r, g, b = [round(x * 255) for x in hexrgb(v["hex"])]
        return f"rgb({r} {g} {b} / {round(v['alpha'] * 100)}%)"
    return v["hex"]

def write_json(rel, data):
    path = os.path.join(ROOT, rel); os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8") as f: json.dump(data, f, ensure_ascii=False, indent=2)

def nest(flat, mk):
    root = {}
    for k, v in flat.items():
        cur = root; parts = k.split("/")
        for p in parts[:-1]: cur = cur.setdefault(p, {})
        cur[parts[-1]] = mk(k, v)
    return root

def build():
    # --- DTCG json
    write_json("tokens/primitive.json", {
        "color": nest(PRIM, lambda k, v: {"$type": "color", "$value": v["hex"] if "alpha" not in v else {"hex": v["hex"], "alpha": v["alpha"]}}),
        "space": {str(s): {"$type": "dimension", "$value": f"{s}px"} for s in SPACING},
        "radius": {k: {"$type": "dimension", "$value": f"{v}px"} for k, v in RADIUS.items()},
        "border-width": {k: {"$type": "dimension", "$value": f"{v}px"} for k, v in BORDER.items()},
    })
    write_json("tokens/semantic.json", {"color": nest(SEMANTIC, lambda k, v: {"$type": "color", "$value": "{color." + v.replace("/", ".") + "}"})})
    write_json("tokens/typography.json", {"font": {
        "family": {"display": {"$value": [NIKKEI, PRET, "sans-serif"]}, "sans": {"$value": [PRET, "-apple-system", "sans-serif"]}},
    }, "typography": nest({t[0]: t for t in TYPE}, lambda k, t: {"$type": "typography", "$value": {
        "fontFamily": "{font.family.display}" if t[1] == NIKKEI else "{font.family.sans}",
        "fontWeight": WEIGHT[t[2]], "fontSize": f"{t[3]}px", "lineHeight": f"{t[4]}px",
        "letterSpacing": f"{t[5] / 100}em", "textTransform": "uppercase" if t[6] == "UPPER" else "none"}})})
    write_json("tokens/effect.json", {"shadow": {k: {"$type": "shadow", "$value": [
        {"color": {"hex": SHADOW_BASE, "alpha": a / 100}, "offsetX": "0px", "offsetY": f"{y}px", "blur": f"{b}px", "spread": f"{s}px"} for y, b, s, a in v]} for k, v in SHADOWS.items()}})

    # --- CSS
    L = ["/* LivePop Design System — generated by scripts/build_tokens.py. 직접 수정 금지 */", ":root {"]
    L.append("  /* primitive: color */")
    for k in PRIM: L.append(f"  {css_name('color/' + k)}: {css_value(k)};")
    L.append("  /* semantic: color */")
    for k, v in SEMANTIC.items(): L.append(f"  {css_name('color/' + k)}: var({css_name('color/' + v)});")
    L.append("  /* space */")
    for s in SPACING: L.append(f"  {css_name('space/' + str(s))}: {s}px;")
    L.append("  /* radius */")
    for k, v in RADIUS.items(): L.append(f"  {css_name('radius/' + k)}: {v}px;")
    for k, v in BLUR.items(): L.append(f"  {css_name('blur/' + k)}: {v}px;")
    for k, v in BORDER.items(): L.append(f"  {css_name('border-width/' + k)}: {v}px;")
    L.append("  /* motion */")
    for k, v in EASE.items(): L.append(f"  {css_name('ease/' + k)}: {v};")
    for k, v in DURATION.items(): L.append(f"  {css_name('duration/' + k)}: {v}ms;")
    L.append(f"  --{PREFIX}-font-display: '{NIKKEI}', '{PRET}', sans-serif;")
    L.append(f"  --{PREFIX}-font-sans: '{PRET}', -apple-system, BlinkMacSystemFont, sans-serif;")
    for k, v in SHADOWS.items():
        r, g, b = [round(x * 255) for x in hexrgb(SHADOW_BASE)]
        L.append(f"  {css_name('shadow/' + k)}: " + ", ".join(f"0 {y}px {bl}px {s}px rgb({r} {g} {b} / {a}%)" for y, bl, s, a in v) + ";")
    L.append("}\n")
    L.append("/* typography utility classes */")
    for name, fam, w, s, lh, ls, case in TYPE:
        cls = "lp-text-" + name.lower().replace("/", "-")
        ff = f"var(--{PREFIX}-font-display)" if fam == NIKKEI else f"var(--{PREFIX}-font-sans)"
        tt = " text-transform: uppercase;" if case == "UPPER" else ""
        L.append(f".{cls} {{ font-family: {ff}; font-weight: {WEIGHT[w]}; font-size: {s}px; line-height: {lh}px; letter-spacing: {ls / 100}em;{tt} }}")
    L.append("""
/* fonts — files live in assets/fonts */
@font-face { font-family: 'PP Nikkei Journal'; font-weight: 800; font-display: swap; src: url('../assets/fonts/PPNikkeiJournal-Ultrabold.woff') format('woff'); }
@font-face { font-family: 'Pretendard'; font-weight: 400; font-display: swap; src: url('../assets/fonts/Pretendard-Regular.woff') format('woff'); }
@font-face { font-family: 'Pretendard'; font-weight: 500; font-display: swap; src: url('../assets/fonts/Pretendard-Medium.woff') format('woff'); }
@font-face { font-family: 'Pretendard'; font-weight: 600; font-display: swap; src: url('../assets/fonts/Pretendard-SemiBold.woff') format('woff'); }
""")
    os.makedirs(os.path.join(ROOT, "build"), exist_ok=True)
    open(os.path.join(ROOT, "build/tokens.css"), "w", encoding="utf-8").write("\n".join(L))

    # --- Tailwind preset
    colors = {}
    for k in SEMANTIC:
        g, n = k.split("/", 1)
        colors.setdefault(g, {})[n] = f"var({css_name('color/' + k)})"
    for fam in palette:
        colors[fam] = {str(st): f"var({css_name(f'color/{fam}/{st}')})" for st in palette[fam]}
    tw = {
        "theme": {
            "colors": {"transparent": "transparent", "current": "currentColor", **colors},
            "spacing": {str(s): f"var({css_name('space/' + str(s))})" for s in SPACING},
            "borderRadius": {k: f"var({css_name('radius/' + k)})" for k in RADIUS},
            "boxShadow": {k: f"var({css_name('shadow/' + k)})" for k in SHADOWS},
            "fontFamily": {"display": [f"var(--{PREFIX}-font-display)"], "sans": [f"var(--{PREFIX}-font-sans)"]},
            "fontSize": {t[0].lower().replace("/", "-"): [f"{t[3]}px", {"lineHeight": f"{t[4]}px", "letterSpacing": f"{t[5] / 100}em", "fontWeight": str(WEIGHT[t[2]])}] for t in TYPE},
        }
    }
    open(os.path.join(ROOT, "build/tailwind.preset.js"), "w", encoding="utf-8").write(
        "// LivePop Design System — generated. 직접 수정 금지\n// usage: presets: [require('./build/tailwind.preset.js')]\nmodule.exports = " + json.dumps(tw, ensure_ascii=False, indent=2) + ";\n")

    # --- TS
    ts = {"color": {k: f"var({css_name('color/' + k)})" for k in SEMANTIC},
          "palette": {f: {str(s): h for s, h in v.items()} for f, v in palette.items()},
          "space": {str(s): s for s in SPACING}, "radius": RADIUS,
          "ease": {k: f"var({css_name('ease/' + k)})" for k in EASE}, "duration": DURATION}
    open(os.path.join(ROOT, "build/tokens.ts"), "w", encoding="utf-8").write(
        "// LivePop Design System — generated. 직접 수정 금지\nexport const tokens = " + json.dumps(ts, ensure_ascii=False, indent=2) + " as const;\nexport type SemanticColor = keyof typeof tokens.color;\n")

    # --- Figma payload
    payload = {
        "prim": {k: {"rgb": hexrgb(v["hex"]), "a": v.get("alpha", 1), "hex": v["hex"], "css": f"var({css_name('color/' + k)})"} for k, v in PRIM.items()},
        "sem": {k: {"ref": v, "scopes": scopes_for(k), "css": f"var({css_name('color/' + k)})"} for k, v in SEMANTIC.items()},
        "space": SPACING, "radius": RADIUS, "border": BORDER,
        "type": [{"name": t[0], "family": t[1], "style": t[2], "size": t[3], "lh": t[4], "ls": t[5], "case": t[6]} for t in TYPE],
        "shadows": {k: [{"y": y, "blur": b, "spread": s, "a": a / 100} for y, b, s, a in v] for k, v in SHADOWS.items()},
        "shadowRgb": hexrgb(SHADOW_BASE),
    }
    write_json("build/figma-payload.json", payload)
    return payload

if __name__ == "__main__":
    p = build()
    print("primitive colors:", len(p["prim"]), "| semantic:", len(p["sem"]), "| type styles:", len(p["type"]), "| shadows:", len(p["shadows"]))
