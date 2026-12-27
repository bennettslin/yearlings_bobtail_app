import React from 'react'
import { useSelector } from 'react-redux'
import cx from 'classnames'
import Transition from '../../Transition'
import InlineSvg from '../../../modules/InlineSvg'
import thoughtStream from '../../../assets/svgs/theatre/thoughtStream'
import { mapSceneSkySeason } from '../../../redux/scene/selector'
import { SEASON_THOUGHT } from '../../../constants/scene/sky'
import './style'

const Thought = () => {
    const
        sceneSeason = useSelector(mapSceneSkySeason),
        isShown = sceneSeason === SEASON_THOUGHT

    return (
        <Transition {...{ isShown }}>
            <InlineSvg
                {...{
                    className: cx(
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
        </Transition>
    )
}

export default Thought
