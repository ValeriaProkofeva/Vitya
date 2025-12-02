import Review1 from './Reviews/Review1'
import Review2 from './Reviews/Review2'
import styles from './Reviews.module.css'


function Reviews() {

    return (
        <>
        <div className={styles.Group}>
         <Review1></Review1>
         <Review2></Review2>
         </div>
        </>
    )
}

export default Reviews