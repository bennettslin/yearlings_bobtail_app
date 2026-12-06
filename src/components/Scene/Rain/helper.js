const WIND_RATIO = 0.1
const DROP_COLOR = '216, 50%, 60%'
const TIMEOUT_BUFFER = 10
const LAYERS = [
    /**
     * Lower divisors mean faster and longer raindrops.
     */
    { opacity: 0.15, minDivisor: 200, maxDivisor: 150, lengthDivisor: 35, count: 300 },
    { opacity: 0.2, minDivisor: 150, maxDivisor: 100, lengthDivisor: 25, count: 200 },
    { opacity: 0.25, minDivisor: 100, maxDivisor: 50, lengthDivisor: 15, count: 100 },
]

export const resetLayers = canvas => {
    const canvasWidth = canvas.width,
        canvasHeight = canvas.height

    for (const layer of LAYERS) {
        layer.x = new Float32Array(layer.count)
        layer.y = new Float32Array(layer.count)
        layer.velocity = new Float32Array(layer.count)

        for (let i = 0; i < layer.count; i++) {
            const
                speedMin = canvasHeight / layer.minDivisor,
                speedMax = canvasHeight / layer.maxDivisor

            layer.x[i] = Math.random() * (canvasWidth + 200) - 100
            layer.y[i] = Math.random() * canvasHeight
            layer.velocity[i] = Math.random() * (speedMax - speedMin) + speedMin
        }
    }
}

export const redrawRain = (canvas, animationRef) => {
    const ctx = canvas.getContext('2d'),
        isRaining = animationRef.current,
        canvasWidth = canvas.width,
        canvasHeight = canvas.height

    ctx.clearRect(0, 0, canvasWidth, canvasHeight)
    ctx.lineWidth = canvasHeight / 400

    if (isRaining) {
        for (let l = 0; l < LAYERS.length; l++) {
            const {
                    x, y, velocity, opacity, lengthDivisor, count,
                } = LAYERS[l],
                trailLength = canvasHeight / lengthDivisor,
                slantX = trailLength * WIND_RATIO

            ctx.beginPath()
            ctx.strokeStyle = `hsla(${DROP_COLOR}, ${opacity})`

            for (let i = 0; i < count; i++) {
                ctx.moveTo(x[i], y[i])
                ctx.lineTo(x[i] + slantX, y[i] + trailLength)

                x[i] += velocity[i] * WIND_RATIO
                y[i] += velocity[i]

                if (y[i] > canvasHeight) {
                    y[i] = -trailLength
                    x[i] = Math.random() * (canvasWidth + 200) - 100

                } else if (x[i] > canvasWidth + 100) {
                    x[i] = -100

                } else if (x[i] < -100) {
                    x[i] = canvasWidth + 100
                }
            }
            ctx.stroke()
        }

        setTimeout(
            () => requestAnimationFrame(
                () => redrawRain(canvas, animationRef),
            ),
            TIMEOUT_BUFFER,
        )
    }
}
