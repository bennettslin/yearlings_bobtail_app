import React from 'react'
import PropTypes from 'prop-types'
import cx from 'classnames'
import InlineSvg from '../../../../src/modules/InlineSvg'
import auroraBorealis from '../../../../src/assets/svgs/theatre/auroraBorealis'
import { SEASON_MAGIC } from '../../../../src/constants/scene/sky'
import './style'

const Aurora = ({ season }) => {
    let child
    if (season === SEASON_MAGIC) {
        child = auroraBorealis
    }

    return child ? (
        <InlineSvg
            {...{
                className: cx(
                    'AdminAurora',
                    'Aurora',
                    'abF',
                ),
                svgClassName: cx(
                    `aurora`,
                ),
            }}
        >
            {auroraBorealis}
        </InlineSvg>
    ) : null
}

Aurora.propTypes = {
    season: PropTypes.string.isRequired,
}

export default Aurora
