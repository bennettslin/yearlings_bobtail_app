import React from 'react'
import { useSelector } from 'react-redux'
import cx from 'classnames'
import Transition from '../../Transition'
import InlineSvg from '../../../modules/InlineSvg'
import auroraBorealis from '../../../assets/svgs/theatre/auroraBorealis'
import { mapSceneSkySeason } from '../../../redux/scene/selector'
import { SEASON_MAGIC } from '../../../constants/scene/sky'
import './style'

const Aurora = () => {
    const
        sceneSeason = useSelector(mapSceneSkySeason),
        isShown = sceneSeason === SEASON_MAGIC

    return (
        <Transition {...{ isShown }}>
            <InlineSvg
                {...{
                    className: cx(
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
        </Transition>
    )
}

export default Aurora
