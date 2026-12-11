import React, { memo } from 'react'
import PropTypes from 'prop-types'
import { useSelector } from 'react-redux'
import PresenceSvg from './Svg'
import { getMapIsPresenceShown } from '../../redux/presence/selector'
import Transition from '../Transition'

const Presence = ({
    yIndex,
    presenceType,
    actorKey,
    presenceKey,

}) => {
    const isPresenceShown = useSelector(getMapIsPresenceShown({
        yIndex,
        presenceType,
        actorKey,
        presenceKey,
    }))

    return (
        <Transition {...{ isShown: isPresenceShown }}>
            <PresenceSvg
                {...{
                    presenceType,
                    actorKey,
                    presenceKey,
                }}
            />
        </Transition>
    )
}

Presence.propTypes = {
    yIndex: PropTypes.number.isRequired,
    presenceType: PropTypes.string.isRequired,
    actorKey: PropTypes.string,
    presenceKey: PropTypes.string.isRequired,
}

export default memo(Presence)
