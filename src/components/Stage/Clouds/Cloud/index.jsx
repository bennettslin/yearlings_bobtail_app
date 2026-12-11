import React from 'react'
import PropTypes from 'prop-types'
import cx from 'classnames'
import InlineSvg from '../../../../modules/InlineSvg'
import Transition from '../../../Transition'
import './style'

const Cloud = ({ children, season, isShown }) => (
    <Transition {...{ isShown }}>
        <InlineSvg
            {...{
                className: cx(
                    'Cloud',
                    'Transition__child',
                    'top__transition',
                    'top__transitionIndex__0',
                    `Cloud__${season}`,
                    'abF',
                ),
                svgClassName: cx(
                    `cloud__${season}`,
                ),
            }}
        >
            {children}
        </InlineSvg>
    </Transition>
)

Cloud.propTypes = {
    children: PropTypes.node.isRequired,
    season: PropTypes.string.isRequired,
    isShown: PropTypes.bool.isRequired,
}

export default Cloud
