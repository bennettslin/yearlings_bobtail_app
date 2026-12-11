import React from 'react'
import PropTypes from 'prop-types'
import cx from 'classnames'
import { CSSTransition } from 'react-transition-group'
import InlineSvg from '../../../../modules/InlineSvg'
import './style'

const Cloud = ({ children, season, isShown }) => {

    return (
        <CSSTransition
            appear
            {...{
                in: isShown,
                timeout: {
                    exit: 5000,
                    enter: 0,
                },
                // Borrow presence logic for simplicity.
                classNames: {
                    enterDone: 'PresenceContainer__shown',
                },
            }}
        >
            <div
                {...{
                    className: cx(
                        'PresenceContainer',
                    ),
                }}
            >
                <InlineSvg
                    {...{
                        className: cx(
                            'Presence',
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
            </div>
        </CSSTransition>
    )
}

Cloud.propTypes = {
    children: PropTypes.node.isRequired,
    season: PropTypes.string.isRequired,
    isShown: PropTypes.bool.isRequired,
}

export default Cloud
