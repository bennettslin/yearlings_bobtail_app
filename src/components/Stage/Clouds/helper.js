import {
    OVERRIDE_RAIN,
    SEASON_AUTUMN,
    SEASON_FUTURE,
    SEASON_MAGIC,
    SEASON_PAST,
    SEASON_PRESENT,
    SEASON_SPRING,
    SEASON_SUMMER,
    SEASON_WINTER,
} from '../../../constants/scene/sky'

export const getIsShownCloud = ({
    season,
    sceneSeason,
    isRaining,
}) => (
    season === OVERRIDE_RAIN && isRaining
) || (
    season === SEASON_SPRING && (
        sceneSeason === SEASON_SPRING ||
        sceneSeason === SEASON_MAGIC
    )
) || (
    season === SEASON_SUMMER && (
        sceneSeason === SEASON_SUMMER ||
        sceneSeason === SEASON_PAST
    )
) || (
    season === SEASON_AUTUMN && (
        sceneSeason === SEASON_AUTUMN ||
        sceneSeason === SEASON_PRESENT
    )
) || (
    season === SEASON_WINTER && (
        sceneSeason === SEASON_WINTER ||
        sceneSeason === SEASON_FUTURE
    )
)
