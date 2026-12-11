import React from 'react'
import Cloud from './Cloud'
import cloudSpring from '../../../assets/svgs/theatre/cloudSpring'
import cloudSummer from '../../../assets/svgs/theatre/cloudSummer'
import cloudAutumn from '../../../assets/svgs/theatre/cloudAutumn'
import cloudWinter from '../../../assets/svgs/theatre/cloudWinter'
import './style'

const Clouds = () => (
    <>
        <Cloud {...{ season: 'spring' }}>{cloudSpring}</Cloud>
        <Cloud {...{ season: 'summer' }}>{cloudSummer}</Cloud>
        <Cloud {...{ season: 'autumn' }}>{cloudAutumn}</Cloud>
        <Cloud {...{ season: 'winter' }}>{cloudWinter}</Cloud>
    </>
)

export default Clouds
