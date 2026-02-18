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
            <ProductIcon className={styles.productItem} image={skates} text={"Skates"}/>
            <ProductIcon className={styles.productItem} image={boots} text={"Boots"}/>
            <ProductIcon className={styles.productItem} image={liners} text={"Liners"}/>        
            <ProductIcon className={styles.productItem} image={frames} text={"Frames"}/>
            <ProductIcon className={styles.productItem} image={wheels} text={"Wheels"}/>
            <ProductIcon className={styles.productItem} image={socks} text={"Socks"}/>
        </div>
    )
}