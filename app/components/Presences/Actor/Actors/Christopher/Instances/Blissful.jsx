import React from 'react'
import PropTypes from 'prop-types'
import cx from 'classnames'

import Svg from 'components/Svg/Svg'

const propTypes = {
    // From parent.
    className: PropTypes.any
}

const Blissful = ({

    className,

...other }) => {

    return (
        <Svg
            className={cx(
                className,
                'Blissful'
            )}
        >
            <rect
                className={cx(
                    'Actor__temporaryRect'
                )}
                {...other}
            />
            <text
                className={cx(
                    'Presence__temporaryText'
                )}
                {...other}
            >
                {cx(
                    'Blissful'
                )}
            </text>
        </Svg>
    )
}

Blissful.propTypes = propTypes;

export default Blissful
