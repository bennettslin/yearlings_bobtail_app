import React from 'react'
import PropTypes from 'prop-types'
import cx from 'classnames'
import InlineSvg from '../../../../src/modules/InlineSvg'
import thoughtStream from '../../../../src/assets/svgs/theatre/thoughtStream'
import { SEASON_THOUGHT } from '../../../../src/constants/scene/sky'
import './style'

const Thought = ({ season }) => {
    let child
    if (season === SEASON_THOUGHT) {
        child = thoughtStream
    }

    return child ? (
        <InlineSvg
            {...{
                className: cx(
                    'AdminThought',
                    'Thought',
                    'abF',
                ),
                svgClassName: cx(
                    `thought`,
                ),
            }}
        >
            {thoughtStream}
        </InlineSvg>
    ) : null
}

Thought.propTypes = {
    season: PropTypes.string.isRequired,
}

export default Thought
