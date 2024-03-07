import styles from './Post.module.css';

export function Post() {
    return (
        <article className={styles.post}>
            <header>
                <div className={styles.author}>
                    <img className={styles.avatar} src="https://github.com/lucasaol.png" alt="" />
                    <div className={styles.authorInfo}>
                        <strong>Lucas Andrade</strong>
                        <span>Fullstack Web Developer</span>
                    </div>
                </div>

                <time title="06 de março às 20:36" dateTime="2024-03-06 20:36:19">Publicado há 1h</time>
            </header>

            <div className={styles.content}>
                <p>bla clbla ldklajskda</p>
            </div>
        </article>
    );
}