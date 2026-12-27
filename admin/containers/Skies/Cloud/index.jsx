import React from 'react'
import PropTypes from 'prop-types'
import cx from 'classnames'
import InlineSvg from '../../../../src/modules/InlineSvg'
import cloudSpring from '../../../../src/assets/svgs/theatre/cloudSpring'
import cloudSummer from '../../../../src/assets/svgs/theatre/cloudSummer'
import cloudAutumn from '../../../../src/assets/svgs/theatre/cloudAutumn'
import cloudWinter from '../../../../src/assets/svgs/theatre/cloudWinter'
import cloudThought from '../../../../src/assets/svgs/theatre/cloudThought'
import {
    SEASON_AUTUMN,
    SEASON_FUTURE,
    SEASON_PAST,
    SEASON_PRESENT,
    SEASON_SPRING,
    SEASON_SUMMER,
    SEASON_THOUGHT,
    SEASON_WINTER,
} from '../../../../src/constants/scene/sky'
import './style'

const Cloud = ({ time, season }) => {
    let child
    if (season === SEASON_SPRING || season === SEASON_PAST) {
        child = cloudSpring
    } else if (season === SEASON_SUMMER || season === SEASON_PRESENT) {
        child = cloudSummer
    } else if (season === SEASON_AUTUMN || season === SEASON_FUTURE) {
        child = cloudAutumn
    } else if (season === SEASON_WINTER) {
        child = cloudWinter
    } else if (season === SEASON_THOUGHT) {
        child = cloudThought
    }

    return child ? (
        <div
            {...{
                className: cx(
                    'AdminClouds',
                    'Clouds',
                    'abF',
                    time,
                    season,
                ),
            }}
        >
            <InlineSvg
                {...{
                    className: cx(
                        'AdminCloud',
                        'Cloud',
                        `Cloud__${season}`,
                        'abF',
                    ),
                    svgClassName: cx(
                        `cloud__${season}`,
                    ),
                }}
            >
                {child}
            </InlineSvg>
        </div>
    ) : null
}

Cloud.propTypes = {
    time: PropTypes.string.isRequired,
    season: PropTypes.string.isRequired,
}

export default Cloud
