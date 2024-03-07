import { Avatar } from './Avatar';
import { Comment } from './Comment';
import styles from './Post.module.css';

export function Post() {
    return (
        <article className={styles.post}>
            <header>
                <div className={styles.author}>
                    <Avatar src="https://github.com/lucasaol.png" />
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

            <form className={styles.commentForm}>
                <strong>Deixe seu feedback</strong>
                <textarea
                    placeholder="Deixe um comentário"
                />
                
                <footer>
                    <button type="submit">Publicar</button>
                </footer>
            </form>

            <div className={styles.commentList}>
                <Comment />
                <Comment />
                <Comment />
            </div>
        </article>
    );
}