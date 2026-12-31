import {
    SEASON_AUTUMN,
    SEASON_FUTURE,
    SEASON_PAST,
    SEASON_PRESENT,
    SEASON_SPRING,
    SEASON_SUMMER,
    SEASON_WINTER,
} from '../../../constants/scene/sky'

export const getIsShownCloud = ({
    season,
    cloudSeason,
    isRaining,
}) => (
    isRaining ? (
        // When raining, use winter clouds.
        season === SEASON_WINTER && isRaining
    ) : (
        season === SEASON_SPRING && (
            cloudSeason === SEASON_SPRING ||
            cloudSeason === SEASON_PAST
        )
    ) || (
        season === SEASON_SUMMER && (
            cloudSeason === SEASON_SUMMER ||
            cloudSeason === SEASON_PRESENT
        )
    ) || (
        season === SEASON_AUTUMN && (
            cloudSeason === SEASON_AUTUMN ||
            cloudSeason === SEASON_FUTURE
        )
    ) || (
        season === SEASON_WINTER && (
            cloudSeason === SEASON_WINTER
        )
    )
)
