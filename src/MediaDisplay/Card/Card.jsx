import styles from '../Card/Card.module.css'

function Card ({image, text}) {
    return (
        <div className={styles.cardContainer}>
                <img className={styles.image} src={image}></img>           
            <h2 className={styles.text}>{text}</h2>
        </div>
    )    
}
export default Card