import styles from '../MediaDisplay/MediaDisplay.module.css'
import Card from '../MediaDisplay/Card/Card'

import youtube from '../assets/cards/youtube.png'
import media from '../assets/cards/more-from-us.png'
import products from '../assets/cards/products.jpg'
import triangle from '../assets/cards/triangle.jpg'


function MediaDisplay () {
    return (
        <>
        <div className={styles.mediaText}>
            <h1>MEDIA</h1>
        </div>
        <div className={styles.cards}>
            <Card image={products} text={"Products"}/>
            <Card image={media} text={"More from us"}/>
            <Card image={youtube} text={"Youtube channel"}/>
            <Card image={triangle} text={"About Lizard"}/>
        </div>
        </>
    )
}
export default MediaDisplay