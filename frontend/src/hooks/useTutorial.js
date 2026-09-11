import { useContext } from "react";
import { TutorialContext } from "../components/TutorialContext";

export const useTutorial = () => {
    const context = useContext(TutorialContext);
    if (context === undefined) {
        console.error("useTutorial debe usarse dentro de un TutorialProvider");
    }
    return context;
};
