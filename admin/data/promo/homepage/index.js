import { getFormattedSlideMetadata } from '../helpers/slide'
import { CONTACT_TEXT } from '../../../../src/constants/contact'
import {
    ONESHEET_SUBPATH,
    // PITCH_KEYS,
} from '../../../../src/constants/routing'

export default getFormattedSlideMetadata({
    body: [
        {
            title: 'Press material',
            promoKeys: [
                ONESHEET_SUBPATH,
            ],
        },
        // {
        //     title: 'Pitch presentations',
        //     promoKeys: PITCH_KEYS,
        // },
        {
            title: 'Proof of humanity',
            paragraph: [
                {
                    anchor: `Raw music scores`,
                    externalLink: `https://bobtail.substack.com/p/raw-music-scores`,
                },
                { breakTag: true },
                {
                    anchor: `Raw illustrated heads`,
                    externalLink: `https://bobtail.substack.com/p/raw-illustrated-heads`,
                },
                { breakTag: true },
                {
                    anchor: `Raw illustrated bodies`,
                    externalLink: `https://bobtail.substack.com/p/raw-illustrated-bodies`,
                },
                { breakTag: true },
                {
                    anchor: `Old Instagram posts`,
                    externalLink: `https://bobtail.substack.com/p/old-instagram-posts`,
                },
                `: How the drawings were rendered as svg files.`,
                { breakTag: true },
                {
                    anchor: `GitHub repo`,
                    externalLink: `https://github.com/bennettslin/yearlings_bobtail_app`,
                },
                `: Codebase and commit history for the audio webcomic.`,
            ],
        },
        {
            title: 'Contact us',
            paragraph: CONTACT_TEXT,
        },
    ],
})
