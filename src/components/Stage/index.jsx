import React, { useEffect, memo } from 'react'
import PropTypes from 'prop-types'
import cx from 'classnames'
import getStageHoc from '../../hocs/StageHoc'
import Scene from '../Scene'
import Sky from './Sky'
import Clouds from './Clouds'
import Rain from './Rain'
import Wood from './Wood'

const Stage = ({ style, stageWidth = 0, stageHeight = 0 }) => {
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
            <Clouds />
            <Rain {...{ stageWidth, stageHeight }} />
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
