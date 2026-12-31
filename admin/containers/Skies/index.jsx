import React, { useEffect } from 'react'
import cx from 'classnames'
import Sky from './Sky'
import SkyDay from './SkyDay'
import {
    TIME_TWILIGHT,
    TIME_DAWN,
    TIME_NOON,
    TIME_NIGHT,
    TIME_TWILIGHT_TAIWAN,
    TIME_NIGHT_TAIWAN,

    SEASON_SPRING,
    SEASON_SUMMER,
    SEASON_AUTUMN,
    SEASON_WINTER,

    SEASON_STAGE,
    SEASON_PAST,
    SEASON_PRESENT,
    SEASON_FUTURE,

    SEASON_INDOORS,
    SEASON_LOVE,
    SEASON_MAGIC,
    SEASON_OCEAN_TOP,
    SEASON_OCEAN_SIDE,
    SEASON_THOUGHT,
} from '../../../src/constants/scene/sky'
import './style'

const Skies = () => {
    useEffect(() => {
        logMount('Skies')
    }, [])

    return (
        <div
            {...{
                className: cx(
                    'Skies',
                    'abF',
                    'fCC',
                ),
            }}
        >
            <SkyDay {...{ sceneSeason: SEASON_SPRING }} />
            <SkyDay {...{ sceneSeason: SEASON_SUMMER }} />
            <SkyDay {...{ sceneSeason: SEASON_AUTUMN }} />
            <SkyDay {...{ sceneSeason: SEASON_WINTER }} />
            <div className={cx(
                'SkyDay',
                'fCC',
            )}>
                <Sky {...{ sceneSkyTime: TIME_DAWN, sceneSeason: SEASON_PAST }} />
                <Sky {...{ sceneSkyTime: TIME_NOON, sceneSeason: SEASON_PRESENT }} />
                <Sky {...{ sceneSkyTime: TIME_TWILIGHT, sceneSeason: SEASON_FUTURE }} />
                <Sky {...{ sceneSkyTime: TIME_TWILIGHT_TAIWAN, sceneSeason: SEASON_SUMMER }} />
                <Sky {...{ sceneSkyTime: TIME_NIGHT_TAIWAN, sceneSeason: SEASON_SUMMER }} />
                <Sky isRaining {...{ sceneSkyTime: TIME_NIGHT, sceneSeason: SEASON_WINTER }} />
            </div>
            <div className={cx(
                'SkyDay',
                'fCC',
            )}>
                <Sky {...{ sceneSeason: SEASON_OCEAN_TOP }} />
                <Sky {...{ sceneSeason: SEASON_OCEAN_SIDE }} />
                <Sky {...{ sceneSeason: SEASON_STAGE }} />
                <Sky {...{ sceneSeason: SEASON_INDOORS }} />
                <Sky {...{ sceneSeason: SEASON_LOVE }} />
                <Sky {...{ sceneSeason: SEASON_THOUGHT }} />
                <Sky {...{ sceneSeason: SEASON_MAGIC }} />
            </div>
        </div>
    )
}

export default Skies
