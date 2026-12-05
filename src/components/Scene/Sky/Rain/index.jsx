// The scene sky.
import React, { useEffect, useRef } from 'react'
import { useSelector } from 'react-redux'
import cx from 'classnames'
import { mapIsRaining } from '../../../../redux/scene/selector'
import {
    CANVAS_HEIGHT,
    CANVAS_WIDTH,
    drawRain,
} from './helper'

const Rain = () => {
    const
        canvasElement = useRef(),
        animationRef = useRef(),
        isRaining = useSelector(mapIsRaining)

    animationRef.current = isRaining

    useEffect(() => {
        const
            canvas = canvasElement.current,
            ctx = canvas.getContext('2d')

        drawRain(ctx, animationRef)
    }, [isRaining])

    return (
        <canvas
            {...{
                ref: canvasElement,
                className: cx(
                    'Rain',
                    'abF',
                ),
                // Hard-coded for performance.
                width: CANVAS_WIDTH,
                height: CANVAS_HEIGHT,
            }}
        />
    )
}

export default Rain
