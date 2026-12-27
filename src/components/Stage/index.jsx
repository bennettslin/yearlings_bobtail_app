import React, { useEffect, memo } from 'react'
import PropTypes from 'prop-types'
import cx from 'classnames'
import { useSelector } from 'react-redux'
import getStageHoc from '../../hocs/StageHoc'
import Scene from '../Scene'
import Sky from './Sky'
import Aurora from './Aurora'
import Thought from './Thought'
import Clouds from './Clouds'
import Rain from './Rain'
import Wood from './Wood'
import { mapIsRaining } from '../../redux/scene/selector'

const Stage = ({ style, stageWidth = 0, stageHeight = 0 }) => {
    const isRaining = useSelector(mapIsRaining)

    useEffect(() => {
        logMount('Stage')
    }, [])

    return (
        <div
            {...{
                className: cx(
                    'Stage',
                    'abF',
                    'ovH',
                ),
                style,
            }}
        >
            <Sky />
            <Aurora />
            <Thought />
            <Clouds />
            <Rain {...{ stageWidth, stageHeight, isRaining }} />
            <Wood />
            <Scene />
        </div>
    )
}

Stage.propTypes = {
    // Passed by stage HOC.
    style: PropTypes.object,
    stageWidth: PropTypes.number,
    stageHeight: PropTypes.number,
}

export default memo(getStageHoc(Stage))
