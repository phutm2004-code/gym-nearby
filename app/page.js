import GymList from "./components/GymList";
import { gyms } from "./data/gyms";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.page}>
      <header className={styles.hero}>
        <p className={styles.eyebrow}>GYM NEARBY · BẢN THỬ</p>
        <h1>Khám phá phòng gym quanh bạn</h1>
        <p>Bước đầu cho ứng dụng tìm phòng gym gần bạn.</p>
      </header>
      <section className={styles.section}>
        <h2>Danh sách minh họa</h2><p>Dữ liệu mẫu, chưa kết nối bản đồ hoặc vị trí thực.</p>
        <GymList gyms={gyms} />
      </section>
    </main>
  );
}