"use client";

import { useState } from "react"; // 追加
import { fetchImage } from "./fetch-image";
import styles from "./page.module.css";

type CatImageProps = {
    url: string;
};

// 画像を表示するコンポーネント
export function CatImage({ url }: CatImageProps) {
    const [imageUrl, setImageUrl] = useState(url);

    const refreshImage = async() => {
        setImageUrl(""); //初期化
        const image = await fetchImage();
        setImageUrl(image.url);
    };

    return (
        <div className={styles.page}>
            {/* (4) ボタンの表示 */}
            <button onClick={refreshImage}className={styles.button}>One more cat!</button>
            {/* (5) 画像の表示 */}
            <div className = {styles.frame}>
                {imageUrl && <img src={imageUrl} className={styles.img}/>}</div>
            <img src = {url} />
        </div>
    );
}