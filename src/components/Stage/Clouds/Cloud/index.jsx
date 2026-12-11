import React from 'react'
import PropTypes from 'prop-types'
import cx from 'classnames'
import InlineSvg from '../../../../modules/InlineSvg'

const Cloud = ({ children, season }) => (
    <InlineSvg
        {...{
            className: cx(
                'Cloud',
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
)

Cloud.propTypes = {
    children: PropTypes.node.isRequired,
    season: PropTypes.string.isRequired,
}

export default Cloud
