// The scene sky.
import React, { useEffect, useRef } from 'react'
import { useSelector } from 'react-redux'
import PropTypes from 'prop-types'
import cx from 'classnames'
import { mapIsRaining } from '../../../redux/scene/selector'
import {
    redrawRain,
    resetLayers,
} from './helper'

const Rain = ({ stageWidth, stageHeight }) => {
    const
        canvasElement = useRef(),
        animationRef = useRef(),
        isRaining = useSelector(mapIsRaining)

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
}

export default Rain
