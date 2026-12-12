import React from 'react'
import Cloud from './Cloud'
import { useSelector } from 'react-redux'
import { mapSceneSkySeason } from '../../../redux/scene/selector'
import cloudSpring from '../../../assets/svgs/theatre/cloudSpring'
import cloudSummer from '../../../assets/svgs/theatre/cloudSummer'
import cloudAutumn from '../../../assets/svgs/theatre/cloudAutumn'
import cloudWinter from '../../../assets/svgs/theatre/cloudWinter'
import {
    SEASON_AUTUMN,
    SEASON_FUTURE,
    SEASON_MAGIC,
    SEASON_PAST,
    SEASON_PRESENT,
    SEASON_SPRING,
    SEASON_SUMMER,
    SEASON_WINTER,
} from '../../../constants/scene/sky'

const Clouds = () => {
    const sceneSeason = useSelector(mapSceneSkySeason)

    return (
        <>
            <Cloud
                {...{
                    season: SEASON_SPRING,
                    isShown:
                        sceneSeason === SEASON_SPRING ||
                        sceneSeason === SEASON_PAST,
                }}>
                {cloudSpring}
            </Cloud>
            <Cloud
                {...{
                    season: SEASON_SUMMER,
                    isShown:
                        sceneSeason === SEASON_SUMMER ||
                        sceneSeason === SEASON_PRESENT,
                }}>
                {cloudSummer}
            </Cloud>
            <Cloud
                {...{
                    season: SEASON_AUTUMN,
                    isShown:
                        sceneSeason === SEASON_AUTUMN ||
                        sceneSeason === SEASON_MAGIC,
                }}>
                {cloudAutumn}
            </Cloud>
            <Cloud
                {...{
                    season: SEASON_WINTER,
                    isShown:
                        sceneSeason === SEASON_WINTER ||
                        sceneSeason === SEASON_FUTURE,
                }}>
                {cloudWinter}
            </Cloud>
        </>
    )
}

export default Clouds
