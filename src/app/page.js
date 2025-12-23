import Image from "next/image";
import styles from "./page.module.css";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import DashBoard from "./components/DashBoard/DashBoard";


export default function Home() {
  return (
    <>
    <Header />
    <DashBoard />
    <Footer />
    </>
  );
}
