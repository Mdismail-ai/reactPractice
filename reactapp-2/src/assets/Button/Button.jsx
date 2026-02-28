import styles from "./Button.module.css"


const Button =()=>{
    return(
        <div className={styles.box}>
            <div>
                <button className={styles.btn}>Click me</button>
            </div>
        </div>
    )
}
export default Button   