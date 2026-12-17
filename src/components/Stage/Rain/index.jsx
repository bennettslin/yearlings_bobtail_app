// The scene sky.
import React, { useEffect, useRef } from 'react'
import PropTypes from 'prop-types'
import cx from 'classnames'
import {
    redrawRain,
    resetLayers,
} from './helper'

const Rain = ({ stageWidth, stageHeight, isRaining = false }) => {
    const
        canvasElement = useRef(),
        animationRef = useRef()

    animationRef.current = isRaining

    useEffect(() => {
        resetLayers(canvasElement.current)
    }, [stageWidth, stageHeight])

    useEffect(() => {
        redrawRain(canvasElement.current, animationRef)
    }, [isRaining])

    return (
        <canvas
            {...{
                ref: canvasElement,
                className: cx(
                    'Rain',
                    'abF',
                ),
                width: stageWidth,
                height: stageHeight,
            }}
        />
    )
}

Rain.propTypes = {
    // Passed by stage HOC.
    style: PropTypes.object,
    stageWidth: PropTypes.number,
    stageHeight: PropTypes.number,
    isRaining: PropTypes.bool,
}

export default Rain
