import {
    SEASON_AUTUMN,
    SEASON_FUTURE,
    SEASON_PAST,
    SEASON_PRESENT,
    SEASON_SPRING,
    SEASON_SUMMER,
    SEASON_THOUGHT,
    SEASON_WINTER,
} from '../../../constants/scene/sky'

export const getIsShownCloud = ({
    season,
    sceneSeason,
    isRaining,
}) => (
    isRaining ? (
        // When raining, use winter clouds.
        season === SEASON_WINTER && isRaining
    ) : (
        season === SEASON_SPRING && (
            sceneSeason === SEASON_SPRING ||
            sceneSeason === SEASON_PAST
        )
    ) || (
        season === SEASON_SUMMER && (
            sceneSeason === SEASON_SUMMER ||
            sceneSeason === SEASON_PRESENT
        )
    ) || (
        season === SEASON_AUTUMN && (
            sceneSeason === SEASON_AUTUMN ||
            sceneSeason === SEASON_FUTURE
        )
    ) || (
        season === SEASON_WINTER && (
            sceneSeason === SEASON_WINTER
        )
    ) || (
        season === SEASON_THOUGHT && (
            sceneSeason === SEASON_THOUGHT
        )
    )
)
