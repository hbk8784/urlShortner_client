import HomePage from "./pages/Home.page";
import { Toaster } from "sonner";

const App = () => {
  return (
    <>
      <HomePage />
      <Toaster
        position="bottom-right"
        toastOptions={{
          className: "bg-white/80 dark:bg-black/80 backdrop-blur-md border-white/30 dark:border-white/20",
        }}
      />
    </>
  );
};

export default App;
