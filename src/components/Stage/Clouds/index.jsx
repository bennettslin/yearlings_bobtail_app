import React from 'react'
import Cloud from './Cloud'
import { useSelector } from 'react-redux'
import cx from 'classnames'
import {
    mapIsRaining,
    mapSceneCloudSeason,
    mapSceneSkyTime,
} from '../../../redux/scene/selector'
import cloudSpring from '../../../assets/svgs/theatre/cloudSpring'
import cloudSummer from '../../../assets/svgs/theatre/cloudSummer'
import cloudAutumn from '../../../assets/svgs/theatre/cloudAutumn'
import cloudWinter from '../../../assets/svgs/theatre/cloudWinter'
import { getIsShownCloud } from './helper'
import {
    SEASON_AUTUMN,
    SEASON_SPRING,
    SEASON_SUMMER,
    SEASON_WINTER,
} from '../../../constants/scene/sky'
import './style'

const Clouds = () => {
    const
        /**
         * Some songs have cloud seasons that are different from the default
         * season. This was an unfortunate but needed workaround, because some
         * foliage and mountain colors change in autumn and winter, and having
         * decided on those default seasons long ago, I wasn't at liberty to
         * change them.
         */
        cloudSeason = useSelector(mapSceneCloudSeason),
        sceneSkyTime = useSelector(mapSceneSkyTime),
        isRaining = useSelector(mapIsRaining)

    return (
        <div
            {...{
                className: cx(
                    'Clouds',
                    'abF',
                    sceneSkyTime,
                ),
            }}
        >
            <Cloud
                {...{
                    season: SEASON_SPRING,
                    isShown: getIsShownCloud({
                        season: SEASON_SPRING,
                        cloudSeason,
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
                        cloudSeason,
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
                        cloudSeason,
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
                        cloudSeason,
                        isRaining,
                    }),
                }}>
                {cloudWinter}
            </Cloud>
        </div>
    )
}

export default Clouds
