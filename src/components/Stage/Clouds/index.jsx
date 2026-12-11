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
                    isShown: sceneSeason === SEASON_SPRING,
                }}>
                {cloudSpring}
            </Cloud>
            <Cloud
                {...{
                    season: SEASON_SUMMER,
                    isShown: sceneSeason === SEASON_SUMMER,
                }}>
                {cloudSummer}
            </Cloud>
            <Cloud
                {...{
                    season: SEASON_AUTUMN,
                    isShown: sceneSeason === SEASON_AUTUMN,
                }}>
                {cloudAutumn}
            </Cloud>
            <Cloud
                {...{
                    season: SEASON_WINTER,
                    isShown: sceneSeason === SEASON_WINTER,
                }}>
                {cloudWinter}
            </Cloud>
        </>
    )
}

export default Clouds
