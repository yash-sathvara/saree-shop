/**
 * NOOLAM — "Three silks, one weave." ribbon engine
 *
 * Renders up to three textured silk ribbons on a <canvas>:
 *   • every picked silk sweeps in from the left as a wavy, tapered cloth ribbon
 *     that rides on its own guide line;
 *   • once three silks are picked the ribbons interlace into a twisting 3‑strand
 *     braid (the weave spreads left → right).
 *
 * Each ribbon is a "mesh" of thin rotated slices cut from the saree image, so
 * the fabric really follows the curve, narrows when it twists, and is shaded
 * like folded silk. gsap drives the tweens (reveal / slot / braid / pulse);
 * gsap.ticker drives the drawing. No extra dependencies.
 */
import gsap from 'gsap'

export interface WeaveSilk {
    id: string
    /** URL of the saree image used as fabric texture */
    image: string
    /** Fallback / underlay colour (transparent PNG areas show this) */
    color: string
}

interface Strip {
    /** ImageBitmap (GPU-friendly) when supported, otherwise the canvas itself */
    canvas: CanvasImageSource
    /** Width of one seamless period of the strip (px of the strip canvas) */
    period: number
}

interface Strand {
    id: string
    color: string
    strip: Strip | null
    /** 0 → hidden, 1 → fully swept across the stage */
    reveal: number
    /** Float slot (0,1,2). Tweened when a neighbour is removed. */
    slot: number
    seed: number
    leaving: boolean
    // per-slice buffers
    ys: Float32Array
    ws: Float32Array
    zs: Float32Array
    an: Float32Array
    fo: Float32Array
    tx: Float32Array
}

const TWO_PI = Math.PI * 2
const STEP = 4 // slice width in CSS px
const X0 = -24 // first slice x (starts off-canvas)
const STRIP_H = 192 // texture strip height
const MAX_DPR = 1.75

const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v)
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const smooth = (t: number) => t * t * (3 - 2 * t)

/** 21 pre-built fold-shading colours (dark ↔ light) so we don't build strings per slice */
const FOLD_STYLES: string[] = Array.from({ length: 21 }, (_, k) => {
    const v = (k - 10) / 10
    return v >= 0
        ? `rgba(255,250,240,${(v * 0.26).toFixed(3)})`
        : `rgba(10,4,6,${(-v * 0.34).toFixed(3)})`
})

/* -------------------------------------------------------------------------- */
/*  Texture strip: crop the cloth part of the saree, mirror‑tile it seamlessly */
/* -------------------------------------------------------------------------- */

const stripCache = new Map<string, Promise<Strip>>()

function loadImage(src: string): Promise<HTMLImageElement> {
    return new Promise((resolve, reject) => {
        const img = new Image()
        img.decoding = 'async'
        img.onload = () => resolve(img)
        img.onerror = () => reject(new Error(`Could not load ${src}`))
        img.src = src
    })
}

async function buildStrip(img: HTMLImageElement, color: string): Promise<Strip> {
    const iw = img.naturalWidth || 1
    const ih = img.naturalHeight || 1

    // 1) find the opaque bounding box (the saree images are cut-outs)
    let bx = 0
    let by = 0
    let bw = iw
    let bh = ih
    try {
        const pw = 80
        const ph = Math.max(8, Math.round((pw * ih) / iw))
        const probe = document.createElement('canvas')
        probe.width = pw
        probe.height = ph
        const pc = probe.getContext('2d', { willReadFrequently: true })
        if (pc) {
            pc.drawImage(img, 0, 0, pw, ph)
            const data = pc.getImageData(0, 0, pw, ph).data
            let minX = pw
            let minY = ph
            let maxX = -1
            let maxY = -1
            for (let y = 0; y < ph; y++) {
                for (let x = 0; x < pw; x++) {
                    if (data[(y * pw + x) * 4 + 3] > 40) {
                        if (x < minX) minX = x
                        if (x > maxX) maxX = x
                        if (y < minY) minY = y
                        if (y > maxY) maxY = y
                    }
                }
            }
            if (maxX >= minX && maxY >= minY) {
                bx = (minX / pw) * iw
                by = (minY / ph) * ih
                bw = ((maxX - minX + 1) / pw) * iw
                bh = ((maxY - minY + 1) / ph) * ih
            }
        }
    } catch {
        /* keep full image if pixels can't be read */
    }

    // 2) crop the middle of the garment (cloth + weave, no hanger / background)
    const cx = bx + bw * 0.2
    const cw = Math.max(8, bw * 0.6)
    const cy = by + bh * 0.36
    const ch = Math.max(8, bh * 0.36)

    // 3) mirror-tile into one long strip. An even number of tiles + 1 extra copy
    //    of tile 0 means the strip wraps with no visible seam.
    const tileW = clamp(Math.round((STRIP_H * cw) / ch), 160, 720)
    const tiles = 4
    const period = tiles * tileW

    const canvas = document.createElement('canvas')
    canvas.width = period + tileW
    canvas.height = STRIP_H
    const ctx = canvas.getContext('2d')
    if (ctx) {
        ctx.fillStyle = color
        ctx.fillRect(0, 0, canvas.width, canvas.height)
        for (let i = 0; i <= tiles; i++) {
            ctx.save()
            ctx.translate(i * tileW, 0)
            if (i % 2 === 1) {
                ctx.translate(tileW, 0)
                ctx.scale(-1, 1)
            }
            ctx.drawImage(img, cx, cy, cw, ch, 0, 0, tileW, STRIP_H)
            ctx.restore()
        }
    }
    if (ctx) {
        // bake the silk edge-shading into the texture once, instead of drawing a
        // gradient over every slice on every frame
        const g = ctx.createLinearGradient(0, 0, 0, STRIP_H)
        g.addColorStop(0, 'rgba(0,0,0,0.30)')
        g.addColorStop(0.16, 'rgba(0,0,0,0.04)')
        g.addColorStop(0.46, 'rgba(255,255,255,0.10)')
        g.addColorStop(0.6, 'rgba(0,0,0,0)')
        g.addColorStop(0.84, 'rgba(0,0,0,0.05)')
        g.addColorStop(1, 'rgba(0,0,0,0.34)')
        ctx.fillStyle = g
        ctx.fillRect(0, 0, canvas.width, STRIP_H)
    }

    let source: CanvasImageSource = canvas
    try {
        if (typeof createImageBitmap === 'function') source = await createImageBitmap(canvas)
    } catch {
        /* keep canvas */
    }
    return { canvas: source, period }
}

function getStrip(src: string, color: string): Promise<Strip> {
    const key = `${src}|${color}`
    let p = stripCache.get(key)
    if (!p) {
        p = loadImage(src)
            .then((img) => (img.decode ? img.decode().catch(() => undefined).then(() => img) : img))
            .then((img) => buildStrip(img, color))
        stripCache.set(key, p)
    }
    return p
}

/* -------------------------------------------------------------------------- */
/*  Engine                                                                    */
/* -------------------------------------------------------------------------- */

export class WeaveRibbonEngine {
    private canvas: HTMLCanvasElement
    private ctx: CanvasRenderingContext2D
    private width = 0
    private height = 0
    private dpr = 1
    private count = 0 // slices per strand

    private strands = new Map<string, Strand>()
    private state = { braid: 0, pulse: 0 }
    private braidTarget = 0
    private weaveCall: gsap.core.Tween | null = null
    private order: Strand[] = []

    private t0 = performance.now()
    private visible = true
    private dirty = true
    private destroyed = false
    private reduced = false
    private seedCounter = 0
    private dprCap = MAX_DPR
    private lastFrame = 0
    private slowFrames = 0

    private resizeObs: ResizeObserver | null = null
    private intersectObs: IntersectionObserver | null = null

    constructor(canvas: HTMLCanvasElement) {
        this.canvas = canvas
        const ctx = canvas.getContext('2d')
        if (!ctx) throw new Error('Canvas 2D is not available')
        this.ctx = ctx

        this.reduced =
            typeof window.matchMedia === 'function' &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches

        const host = canvas.parentElement ?? canvas
        this.resizeObs = new ResizeObserver(() => this.resize())
        this.resizeObs.observe(host)

        this.intersectObs = new IntersectionObserver(
            (entries) => {
                const entry = entries[entries.length - 1]
                if (entry) {
                    this.visible = entry.isIntersecting
                    if (this.visible) this.dirty = true
                }
            },
            { rootMargin: '120px' },
        )
        this.intersectObs.observe(canvas)

        this.resize()
        gsap.ticker.add(this.tick)
    }

    /* ----------------------------- public API ------------------------------ */

    /**
     * Decode images and build fabric textures in the background (one per idle
     * slot) so the first pick doesn't hitch.
     */
    preload(silks: WeaveSilk[]) {
        silks.forEach((silk, i) => {
            window.setTimeout(() => {
                if (!this.destroyed) getStrip(silk.image, silk.color).catch(() => undefined)
            }, 250 + i * 180)
        })
    }

    /** Call whenever the picked silks change (order = slot order I, II, III). */
    setSelection(silks: WeaveSilk[]) {
        if (this.destroyed) return
        const wanted = new Set(silks.map((s) => s.id))

        silks.forEach((silk, idx) => {
            const existing = this.strands.get(silk.id)
            if (!existing) {
                const strand = this.createStrand(silk, idx)
                this.strands.set(silk.id, strand)
                getStrip(silk.image, silk.color)
                    .then((strip) => {
                        if (this.destroyed || strand.leaving) return
                        strand.strip = strip
                        this.sweepIn(strand)
                    })
                    .catch(() => {
                        this.strands.delete(silk.id)
                    })
                return
            }

            if (existing.leaving) {
                // user picked it again while it was retracting → bring it back
                existing.leaving = false
                gsap.killTweensOf(existing, 'reveal')
                existing.slot = idx
                if (existing.strip) this.sweepIn(existing)
                return
            }

            if (existing.slot !== idx) {
                gsap.killTweensOf(existing, 'slot')
                this.to(existing, { slot: idx, duration: 0.9, ease: 'power2.inOut' })
            }
        })

        this.strands.forEach((strand) => {
            if (!wanted.has(strand.id) && !strand.leaving) this.retract(strand)
        })

        // Picking silks never weaves them by itself – the braid is started
        // explicitly with playWeave(). If the selection drops below three while a
        // braid is showing, unweave back to free ribbons.
        if (silks.length < 3 && this.braidTarget !== 0) this.unweave()
        this.dirty = true
    }

    /**
     * Plays the braid. Resolves after `seconds` (weave in, then hold) so the
     * caller can reset the selection. Does nothing unless three ribbons exist.
     */
    playWeave(seconds = 3): Promise<void> {
        return new Promise((resolve) => {
            if (this.destroyed) return resolve()
            this.braidTarget = 1
            gsap.killTweensOf(this.state, 'braid')
            this.to(this.state, { braid: 1, duration: 1.5, ease: 'power2.inOut' })
            this.weaveCall?.kill()
            this.weaveCall = gsap.delayedCall(seconds, () => {
                this.weaveCall = null
                resolve()
            })
            this.dirty = true
        })
    }

    private unweave() {
        this.braidTarget = 0
        gsap.killTweensOf(this.state, 'braid')
        this.to(this.state, { braid: 0, duration: 1.1, ease: 'power2.inOut' })
    }

    /** Little "tighten" squeeze used when the weave is added to the bag. */
    pulse() {
        if (this.destroyed || this.reduced) return
        gsap.killTweensOf(this.state, 'pulse')
        this.state.pulse = 0
        gsap.to(this.state, { pulse: 1, duration: 0.6, ease: 'none' })
    }

    destroy() {
        this.destroyed = true
        gsap.ticker.remove(this.tick)
        this.weaveCall?.kill()
        gsap.killTweensOf(this.state)
        this.strands.forEach((s) => gsap.killTweensOf(s))
        this.strands.clear()
        this.resizeObs?.disconnect()
        this.intersectObs?.disconnect()
    }

    /* ------------------------------ internals ------------------------------ */

    private createStrand(silk: WeaveSilk, slot: number): Strand {
        const n = this.count
        return {
            id: silk.id,
            color: silk.color,
            strip: null,
            reveal: 0,
            slot,
            seed: 0.7 + this.seedCounter++ * 1.9,
            leaving: false,
            ys: new Float32Array(n),
            ws: new Float32Array(n),
            zs: new Float32Array(n),
            an: new Float32Array(n),
            fo: new Float32Array(n),
            tx: new Float32Array(n),
        }
    }

    private sweepIn(strand: Strand) {
        gsap.killTweensOf(strand, 'reveal')
        this.to(strand, { reveal: 1, duration: 1.7, ease: 'power2.out' })
    }

    private retract(strand: Strand) {
        strand.leaving = true
        gsap.killTweensOf(strand, 'reveal')
        this.to(strand, {
            reveal: 0,
            duration: 0.85,
            ease: 'power2.in',
            onComplete: () => {
                if (strand.leaving) this.strands.delete(strand.id)
            },
        })
    }

    /** gsap.to that degrades to an instant set for reduced-motion users. */
    private to(target: object, vars: gsap.TweenVars) {
        if (this.reduced) {
            const { duration, delay, ease, onComplete, ...props } = vars
            void duration
            void delay
            void ease
            gsap.set(target, props)
            this.dirty = true
            if (typeof onComplete === 'function') onComplete()
            return
        }
        gsap.to(target, vars)
    }

    private resize() {
        const host = this.canvas.parentElement ?? this.canvas
        const rect = host.getBoundingClientRect()
        const w = Math.max(1, Math.round(rect.width))
        const h = Math.max(1, Math.round(rect.height))
        const dpr = Math.min(window.devicePixelRatio || 1, this.dprCap)
        if (w === this.width && h === this.height && dpr === this.dpr) return

        this.width = w
        this.height = h
        this.dpr = dpr
        this.canvas.width = Math.round(w * dpr)
        this.canvas.height = Math.round(h * dpr)

        this.count = Math.ceil((w + 48) / STEP) + 1
        this.strands.forEach((s) => {
            s.ys = new Float32Array(this.count)
            s.ws = new Float32Array(this.count)
            s.zs = new Float32Array(this.count)
            s.an = new Float32Array(this.count)
            s.fo = new Float32Array(this.count)
            s.tx = new Float32Array(this.count)
        })
        this.dirty = true
    }

    private hasActive() {
        for (const s of this.strands.values()) {
            if (s.strip && s.reveal > 0.001) return true
        }
        return false
    }

    private tick = () => {
        if (this.destroyed || !this.visible) return
        const animating = this.hasActive() && !this.reduced
        if (!animating && !this.dirty) {
            this.lastFrame = 0
            return
        }
        const now = performance.now()
        if (animating) this.watchFrameRate(now)
        const t = this.reduced ? 3 : (now - this.t0) / 1000
        this.render(t)
        this.dirty = false
    }

    /** If frames keep taking > ~34 ms, lower the canvas resolution step by step. */
    private watchFrameRate(now: number) {
        if (this.lastFrame) {
            const dt = now - this.lastFrame
            if (dt < 250) {
                if (dt > 34) this.slowFrames++
                else if (this.slowFrames > 0) this.slowFrames--
                if (this.slowFrames > 20 && this.dprCap > 1) {
                    this.dprCap = Math.max(1, this.dprCap - 0.5)
                    this.slowFrames = 0
                    this.resize()
                }
            }
        }
        this.lastFrame = now
    }

    /** Centre line of a free (un-woven) ribbon that sits on guide slot `s`. */
    private freeBase(u: number, s: number) {
        const H = this.height
        return (
            H * (0.28 + 0.22 * s) +
            H * 0.09 * Math.sin(u * 1.25 + s * 2.1) +
            H * 0.035 * Math.sin(u * 2.9 + s * 1.3 + 1)
        )
    }

    private drawGuides() {
        const { ctx, width: W } = this
        const a = 0.32 * (1 - clamp(this.state.braid, 0, 1))
        if (a <= 0.01) return
        ctx.lineWidth = 1.2
        ctx.strokeStyle = `rgba(28,18,20,${a.toFixed(3)})`
        for (let s = 0; s < 3; s++) {
            ctx.beginPath()
            for (let x = -10; x <= W + 10; x += 10) {
                const y = this.freeBase((x / W) * TWO_PI, s)
                if (x === -10) ctx.moveTo(x, y)
                else ctx.lineTo(x, y)
            }
            ctx.stroke()
        }
    }

    private render(t: number) {
        const { ctx, canvas, width: W, height: H, dpr } = this
        ctx.setTransform(1, 0, 0, 1, 0, 0)
        ctx.clearRect(0, 0, canvas.width, canvas.height)
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

        this.drawGuides()

        const active: Strand[] = []
        this.strands.forEach((s) => {
            if (s.strip && s.reveal > 0.001) active.push(s)
        })
        if (!active.length) return

        const n = this.count
        const wFree = clamp(H * 0.27, 46, 92)
        const wBraid = wFree * 1.28
        const R = H * 0.16
        const tipLen = Math.min(240, W * 0.2)
        const braid = this.state.braid
        const squeeze = 1 - 0.2 * Math.sin(this.state.pulse * Math.PI)
        const texel = STRIP_H / wFree // strip px per css px

        /* ---- 1. build per-slice geometry for every strand ---- */
        for (const st of active) {
            const strip = st.strip as Strip
            const head = -tipLen + st.reveal * (W + 2 * tipLen)
            for (let i = 0; i < n; i++) {
                const x = X0 + i * STEP
                if (x > head) {
                    st.ws[i] = 0
                    continue
                }
                const u = (x / W) * TWO_PI
                const taper = smooth(clamp((head - x) / tipLen, 0, 1))

                // free ribbon
                const yFree =
                    this.freeBase(u, st.slot) +
                    H * 0.03 * Math.sin(u * 1.7 - t * 0.9 + st.seed + st.slot)
                const wob =
                    (0.72 + 0.28 * Math.cos(x * 0.0065 + st.seed * 3 + t * 0.7)) *
                    (0.92 + 0.08 * Math.sin(x * 0.02 - t * 1.3 + st.seed))
                const wFreeHere = wFree * wob

                // braided ribbon (three strands 120° apart on a helix)
                const phi = u * 2.6 - t * 0.8 + (st.slot * TWO_PI) / 3
                const sinP = Math.sin(phi)
                const cosP = Math.cos(phi)
                const yBraid = H * 0.5 + H * 0.04 * Math.sin(u * 1.1 + t * 0.4) + R * sinP
                const wBraidHere = wBraid * (0.42 + 0.58 * Math.abs(cosP))

                // the weave spreads left → right as `braid` goes 0 → 1
                const m = smooth(clamp(braid * 1.7 - 0.7 * (x / W), 0, 1))

                let y = lerp(yFree, yBraid, m)
                // lead tip flutters a little as it sweeps in
                y += (1 - taper) * H * 0.04 * Math.sin(t * 4 + st.seed * 10 + x * 0.02)

                st.ys[i] = y
                st.ws[i] = lerp(wFreeHere, wBraidHere, m) * squeeze * (0.08 + 0.92 * Math.pow(taper, 0.7))
                st.zs[i] = lerp(st.slot * 0.05, cosP, m)
                st.fo[i] = lerp(
                    0.55 * Math.sin(x * 0.021 + st.seed * 5 - t * 0.8),
                    0.65 * cosP,
                    m,
                )
                st.tx[i] =
                    (((x * texel + st.seed * 977 + t * 12) % strip.period) + strip.period) %
                    strip.period
            }
            // slice angles from the centre-line slope
            for (let i = 0; i < n; i++) {
                const a = i > 0 ? i - 1 : 0
                const b = i < n - 1 ? i + 1 : n - 1
                const ang = Math.atan2(st.ys[b] - st.ys[a], (b - a) * STEP)
                st.an[i] = ang
                st.fo[i] = clamp(st.fo[i] - ang * 0.9, -1, 1)
            }
        }

        /* ---- 2. soft drop shadow: 2 cheap stacked fills (no shadowBlur) ---- */
        for (const st of active) {
            let last = -1
            for (let i = 0; i < n; i++) if (st.ws[i] > 0.6) last = i
            if (last < 1) continue
            for (let layer = 0; layer < 2; layer++) {
                const grow = layer * 5
                const dy = 7 + layer * 6
                ctx.fillStyle = layer === 0 ? 'rgba(28,18,20,0.10)' : 'rgba(28,18,20,0.06)'
                ctx.beginPath()
                for (let i = 0; i <= last; i += 2) {
                    const half = st.ws[i] * 0.5 + grow
                    const px = X0 + i * STEP - Math.sin(st.an[i]) * -half
                    const py = st.ys[i] + dy - Math.cos(st.an[i]) * half
                    if (i === 0) ctx.moveTo(px, py)
                    else ctx.lineTo(px, py)
                }
                for (let i = last - (last % 2); i >= 0; i -= 2) {
                    const half = st.ws[i] * 0.5 + grow
                    ctx.lineTo(
                        X0 + i * STEP + Math.sin(st.an[i]) * -half,
                        st.ys[i] + dy + Math.cos(st.an[i]) * half,
                    )
                }
                ctx.closePath()
                ctx.fill()
            }
        }

        /* ---- 3. draw fabric slices, slice by slice, back → front (true interlacing) ---- */
        const order = this.order
        const hw = STEP / 2 + 0.8 // image overlaps neighbours → no gaps on tight curves
        const sw = (STEP + 1.6) * texel
        const shadeHalf = STEP / 2
        for (let i = 0; i < n; i++) {
            order.length = 0
            for (const st of active) if (st.ws[i] > 0.6) order.push(st)
            const k = order.length
            if (!k) continue
            for (let a = 1; a < k; a++) {
                const v = order[a]
                const zv = v.zs[i]
                let j = a - 1
                while (j >= 0 && order[j].zs[i] > zv) {
                    order[j + 1] = order[j]
                    j--
                }
                order[j + 1] = v
            }
            for (let a = 0; a < k; a++) {
                const st = order[a]
                const h = st.ws[i]
                const ang = st.an[i]
                const c = Math.cos(ang)
                const s = Math.sin(ang)
                ctx.setTransform(
                    dpr * c,
                    dpr * s,
                    -dpr * s * h,
                    dpr * c * h,
                    dpr * (X0 + i * STEP),
                    dpr * st.ys[i],
                )
                const strip = st.strip as Strip
                ctx.drawImage(strip.canvas, st.tx[i], 0, sw, STRIP_H, -hw, -0.5, hw * 2, 1)
                const fi = Math.round((st.fo[i] * 0.5 + 0.5) * 20)
                if (fi < 9 || fi > 11) {
                    ctx.fillStyle = FOLD_STYLES[clamp(fi, 0, 20)]
                    ctx.fillRect(-shadeHalf - 0.2, -0.5, STEP + 0.4, 1)
                }
            }
        }
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
}