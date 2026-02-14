import { useState, useEffect } from 'react';
import styles from '../Banner/Banner.module.css'
import banner1 from '../assets/banner/banner1.jpeg';
import banner2 from '../assets/banner/banner2upscale.png'
import banner3 from '../assets/banner/lizardbottleupscale.png'
import banner4 from '../assets/banner/banner4.jpg'
import arrowLeft from '../assets/arrowLeft.png'
import arrowRight from '../assets/arrowRight.png'


function Banner () {

    let [bannerIndex, setBannerIndex] = useState(0);

    /* Variável de estado banners */
    const [banners, setBanners] = useState([
        {
            title: "LZ SETUP",
            description: "For general purpose skating.",
            img: banner1
        },
        
        {
            title: "INLINE SKATES",
            description: "",
            img: banner2
        },

        {
            title: "LIZARD BOTTLE",
            description: "",
            img: banner3
        }
    ]);
    
    /* useEffect para atualizar o banner com o passar do tempo */
    useEffect(() => {
        
        let bannerTimer = setTimeout(() => {
            setBannerIndex((b) => b + 1);
            if (bannerIndex === 2) setBannerIndex(0);            
        }, 5000)
        console.log(`BannerTitle: ${banners[bannerIndex].title}, BannerDescription: ${banners[bannerIndex].description}, Bannerimg: ${banners[bannerIndex].img}`);
        console.log(`index: ${bannerIndex}`); 
        return () => {
            clearTimeout(bannerTimer);
        }
        
    }, [bannerIndex])

    // FUNÇÕES DO BANNER -=-=-=-=-=-=-=-=--=-=-=-=-=-=-=-=--=-=-=-=-=-=-=-=--=-=-=-=-=-=-=-=--=-=-=-=-=-=-=-=--=-=-=-=-=-=-=-=--=-=-=-=-=-=-=-=--=-=-=-=-=-=-=-=--=-=-=-=-=-=-=-=--=-=-=-=-=-=-=-=--=-=-=-=-=-=-=-=-

    /* Retorna para o banner anterior */
    function handlePreviousBanner() {
        if (bannerIndex - 1 < 0) return;
        setBannerIndex((b) => b - 1);
        console.log(`Foi: ${bannerIndex}, ${bannerIndex - 1}`)
    }

    function handleNextBanner() {
        if (bannerIndex + 1 > 2) return;
        setBannerIndex((b) => b + 1);
    }
    
    // HTML -=-=-=-=-=-=-=-=--=-=-=-=-=-=-=-=--=-=-=-=-=-=-=-=--=-=-=-=-=-=-=-=--=-=-=-=-=-=-=-=--=-=-=-=-=-=-=-=--=-=-=-=-=-=-=-=--=-=-=-=-=-=-=-=--=-=-=-=-=-=-=-=--=-=-=-=-=-=-=-=--=-=-=-=-=-=-=-=-
    return (
        <div className={styles.container}>

    <div className={styles.arrowLeft} onClick={() => handlePreviousBanner()}> <img src={arrowLeft}></img> </div>
    <div className={styles.arrowRight} onClick={() => handleNextBanner()}> <img src={arrowRight}></img> </div>

    <img className={styles.banner} src={banners[bannerIndex].img}></img>

        <div className={styles.card}>
            <h1 class={styles.cardTitle}>{banners[bannerIndex].title}</h1>
            <div className={styles.cardText}>
                <p class={styles.cardText}>{banners[bannerIndex].description}</p>
                <button class={styles.cardButton}>BUY NOW</button>
            </div>
        </div>

            

        </div>
    )
}
export default Banner;