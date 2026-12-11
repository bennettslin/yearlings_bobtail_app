import React, { memo } from 'react'
import PropTypes from 'prop-types'
import cx from 'classnames'
import CSSTransition from 'react-transition-group/CSSTransition'
import './style'

const Transition = ({
    children,
    isShown,

}) => {
    return (
        <CSSTransition
            appear
            unmountOnExit
            mountOnEnter
            {...{
                in: isShown,
                timeout: {
                    // Timeout allows presences to transition before unmount.
                    exit: 5000,

                    // No timeout since all delays are handled in stylesheets.
                    enter: 0,
                },
                classNames: {
                    enterDone: 'Transition__shown',
                },
            }}
        >
            {/*
              * This parent container exists solely to take the CSS transition
              * class names. This prevents conflict when the child tries to add
              * its own class names after svgs have loaded.
              */}
            <div
                {...{
                    className: cx(
                        'Transition',
                    ),
                }}
            >
                {children}
            </div>
        </CSSTransition>
    )
}

Transition.propTypes = {
    isShown: PropTypes.bool.isRequired,
    children: PropTypes.node.isRequired,
}

export default memo(Transition)
