export const CANVAS_WIDTH = 800
export const CANVAS_HEIGHT = 600
export const WIND_RATIO = 0.15
export const DROP_COLOR = '216, 45%, 78%'
export const LAYERS = [
    { opacity: 0.12, speedMin: 4, speedMax: 8, length: 10, count: 160 },
    { opacity: 0.18, speedMin: 6, speedMax: 10, length: 12, count: 120 },
    { opacity: 0.24, speedMin: 8, speedMax: 12, length: 16, count: 80 },
]

for (const layer of LAYERS) {
    layer.x = new Float32Array(layer.count)
    layer.y = new Float32Array(layer.count)
    layer.velocity = new Float32Array(layer.count)

    for (let i = 0; i < layer.count; i++) {
        layer.x[i] = Math.random() * (CANVAS_WIDTH + 200) - 100
        layer.y[i] = Math.random() * CANVAS_HEIGHT
        layer.velocity[i] =
            Math.random() *
            (layer.speedMax - layer.speedMin) +
            layer.speedMin
    }
}

export const drawRain = (ctx, animationRef) => {
    ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT)

    const isRaining = animationRef.current
    ctx.lineWidth = 1.5

    if (isRaining) {
        for (let l = 0; l < LAYERS.length; l++) {
            const {
                    x, y, velocity, opacity, length, count,
                } = LAYERS[l],
                slantX = length * WIND_RATIO

            ctx.beginPath()
            ctx.strokeStyle = `hsla(${DROP_COLOR}, ${opacity})`

            for (let i = 0; i < count; i++) {
                ctx.moveTo(x[i], y[i])
                ctx.lineTo(x[i] + slantX, y[i] + length)

                x[i] += velocity[i] * WIND_RATIO
                y[i] += velocity[i]

                if (y[i] > CANVAS_HEIGHT) {
                    y[i] = -length
                    x[i] = Math.random() * (CANVAS_WIDTH + 200) - 100

                } else if (x[i] > CANVAS_WIDTH + 100) {
                    x[i] = -100

                } else if (x[i] < -100) {
                    x[i] = CANVAS_WIDTH + 100
                }
            }
            ctx.stroke()
        }

        requestAnimationFrame(() => drawRain(ctx, animationRef))
    }
}
