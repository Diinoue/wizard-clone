import styles from '../ProductIcon/ProductIcon.module.css'

export default function ProductIcon ({image, text}) {
    return (
    <div className={styles.productItem}>
        <img className={styles.productImg} src={image}></img>
        <p className={styles.productName}>{text}</p>
    </div>
    )
}