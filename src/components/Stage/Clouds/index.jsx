import React from 'react'
import Cloud from './Cloud'
import { useSelector } from 'react-redux'
import { mapIsRaining, mapSceneSkySeason } from '../../../redux/scene/selector'
import cloudSpring from '../../../assets/svgs/theatre/cloudSpring'
import cloudSummer from '../../../assets/svgs/theatre/cloudSummer'
import cloudAutumn from '../../../assets/svgs/theatre/cloudAutumn'
import cloudWinter from '../../../assets/svgs/theatre/cloudWinter'
import cloudMagic from '../../../assets/svgs/theatre/cloudMagic'
import { getIsShownCloud } from './helper'
import {
    SEASON_AUTUMN,
    SEASON_MAGIC,
    SEASON_SPRING,
    SEASON_SUMMER,
    SEASON_WINTER,
} from '../../../constants/scene/sky'

const Clouds = () => {
    const
        sceneSeason = useSelector(mapSceneSkySeason),
        isRaining = useSelector(mapIsRaining)

    return (
        <>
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
                    season: SEASON_MAGIC,
                    isShown: getIsShownCloud({
                        season: SEASON_MAGIC,
                        sceneSeason,
                        isRaining,
                    }),
                }}>
                {cloudMagic}
            </Cloud>
        </>
    )
}

export default Clouds
