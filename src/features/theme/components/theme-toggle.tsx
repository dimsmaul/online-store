import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";
import { Button } from "@/components/ui/button";

// export interface ThemeToggleTypes {}

const ThemeToggleButton: React.FC = () => {
  return (
    <Button variant="outline" size={"icon"}>
      <AnimatedThemeToggler />
    </Button>
    // <button
    //   onClick={toggleTheme}
    //   type="button"
    //   className={clsx(
    //     "px-2 py-2 border-[1px] border-support-100/30 transition-all duration-300 text-support-100 rounded-lg flex items-center ",
    //     props.className
    //   )}
    // >
    //   <Icon path={mdiThemeLightDark} size={props.size || 1} />
    //   <span className={clsx(props.showLabel ? "ml-2" : "hidden")}>
    //     {theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
    //   </span>
    // </button>
  );
};

export default ThemeToggleButton;
