import React from 'react'
import Cloud from './Cloud'
import { useSelector } from 'react-redux'
import cx from 'classnames'
import {
    mapIsRaining,
    mapSceneSkySeason,
    mapSceneSkyTime,
} from '../../../redux/scene/selector'
import cloudSpring from '../../../assets/svgs/theatre/cloudSpring'
import cloudSummer from '../../../assets/svgs/theatre/cloudSummer'
import cloudAutumn from '../../../assets/svgs/theatre/cloudAutumn'
import cloudWinter from '../../../assets/svgs/theatre/cloudWinter'
import cloudThought from '../../../assets/svgs/theatre/cloudThought'
import { getIsShownCloud } from './helper'
import {
    SEASON_AUTUMN,
    SEASON_SPRING,
    SEASON_SUMMER,
    SEASON_THOUGHT,
    SEASON_WINTER,
} from '../../../constants/scene/sky'
import './style'

const Clouds = () => {
    const
        sceneSeason = useSelector(mapSceneSkySeason),
        sceneSkyTime = useSelector(mapSceneSkyTime),
        isRaining = useSelector(mapIsRaining)

    return (
        <div
            {...{
                className: cx(
                    'Clouds',
                    'abF',
                    sceneSkyTime,
                    sceneSeason,
                ),
            }}
        >
            <Cloud
                {...{
                    season: SEASON_SPRING,
                    isShown: getIsShownCloud({
                        season: SEASON_SPRING,
                        sceneSeason,
                        isRaining,
                    }),
                }}>
                {cloudSpring}
            </Cloud>
            <Cloud
                {...{
                    season: SEASON_SUMMER,
                    isShown: getIsShownCloud({
                        season: SEASON_SUMMER,
                        sceneSeason,
                        isRaining,
                    }),
                }}>
                {cloudSummer}
            </Cloud>
            <Cloud
                {...{
                    season: SEASON_AUTUMN,
                    isShown: getIsShownCloud({
                        season: SEASON_AUTUMN,
                        sceneSeason,
                        isRaining,
                    }),
                }}>
                {cloudAutumn}
            </Cloud>
            <Cloud
                {...{
                    season: SEASON_WINTER,
                    isShown: getIsShownCloud({
                        season: SEASON_WINTER,
                        sceneSeason,
                        isRaining,
                    }),
                }}>
                {cloudWinter}
            </Cloud>
            <Cloud
                {...{
                    season: SEASON_THOUGHT,
                    isShown: getIsShownCloud({
                        season: SEASON_THOUGHT,
                        sceneSeason,
                        isRaining,
                    }),
                }}>
                {cloudThought}
            </Cloud>
        </div>
    )
}

export default Clouds
