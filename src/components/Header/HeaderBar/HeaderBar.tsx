import styles from "../Header.module.css";
import HeaderActions from "../HeaderActions";
import HeaderLogo from "../HeaderLogo";
import HeaderNav from "../HeaderNav";

type HeaderBarProps = {
  isMenuOpen: boolean;
  onMenuToggle: () => void;
};

export default function HeaderBar({ isMenuOpen, onMenuToggle }: HeaderBarProps) {
  return (
    <div className={styles.ddsMainBar}>
      <HeaderLogo />
      <HeaderNav />
      <HeaderActions isMenuOpen={isMenuOpen} onMenuToggle={onMenuToggle} />
    </div>
  );
}
