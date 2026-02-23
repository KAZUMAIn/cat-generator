import { connection } from "next/server"; // 追加
import { CatImage } from "./cat-image";
import { fetchImage } from "./fetch-image";

export default async function Home() {
  // ビルド時にページを生成するのではなく、リクエスト時に関数を呼び出し画像を固定化させない
  await connection();
  const image = await fetchImage();
  console.log("Home: 画像情報を取得しました", image);
  return <CatImage url = {image.url} />;
}