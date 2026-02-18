import { useState } from 'react';
import ProductIcon from '../Products/ProductIcon/ProductIcon'
import styles from '../Products/Products.module.css'

import boots from '../assets/products/boots.jpg'
import frames from '../assets/products/frames.jpg'
import liners from '../assets/products/liners.jpg'
import skates from '../assets/products/skates.jpg'
import socks from '../assets/products/socks.jpg'
import wheels from '../assets/products/wheels.jpg'



export default function Products () {
    
        /* Produtos */
    const [products, setProducts] = useState([
        {
            title: "Skates",
            img: skates
        },
         
        {
            title: "Boots",    
            img: boots
        },

        {
            title: "frames",    
            img: frames
        },

        {
            title: "liners",    
            img: liners
        },

        {
            title: "socks",    
            img: socks
        },

        {
            title: "wheels",    
            img: wheels
        },
    ])

    
    return (
        <div className={styles.productContainer}>
            <div className={styles.productItem}>
                <img className={styles.productImg} src={skates}></img>
                <p className={styles.productName}>Skates</p>
            </div>
        
            <div className={styles.productItem}>
                <img className={styles.productImg} src={boots}></img>
                <p className={styles.productName}>Boots</p>
            </div>
            
            <div className={styles.productItem}>
                <img className={styles.productImg} src={liners}></img>
                <p className={styles.productName}>Liners</p>
            </div>
        
            <div className={styles.productItem}>
                <img className={styles.productImg} src={frames}></img>
                <p className={styles.productName}>Frames</p>
            </div>
                    
            <div className={styles.productItem}>
                <img className={styles.productImg} src={wheels}></img>
                <p className={styles.productName}>Wheels</p>
            </div>
        
            <div className={styles.productItem}>
                <img className={styles.productImg} src={socks}></img>
                <p className={styles.productName}>Socks</p>
            </div>
        </div>
    )
}