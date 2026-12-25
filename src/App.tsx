import { useCallback, useState } from "react";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Problem from "./components/Problem";
import Idea from "./components/Idea";
import HowItWorks from "./components/HowItWorks";
import Categories from "./components/Categories";
import RealWorld from "./components/RealWorld";
import { ForStudents, ForStartups } from "./components/Audiences";
import Belief from "./components/Belief";
import Footer from "./components/Footer";
import StudentModal from "./components/StudentModal";
import StartupModal from "./components/StartupModal";

type ModalKind = "student" | "startup" | null;

export default function App() {
  const [modal, setModal] = useState<ModalKind>(null);

  const openStudent = useCallback(() => setModal("student"), []);
  const openStartup = useCallback(() => setModal("startup"), []);
  const close = useCallback(() => setModal(null), []);

  return (
    <div className="min-h-screen bg-paper font-body text-ink">
      <Nav onJoinStudent={openStudent} onJoinStartup={openStartup} />
      <main>
        <Hero onJoinStudent={openStudent} onJoinStartup={openStartup} />
        <Problem />
        <Idea />
        <HowItWorks />
        <Categories />
        <RealWorld />
        <ForStudents onJoinStudent={openStudent} />
        <ForStartups onJoinStartup={openStartup} />
        <Belief onJoinStudent={openStudent} />
      </main>
      <Footer onJoinStudent={openStudent} onJoinStartup={openStartup} />

      <StudentModal open={modal === "student"} onClose={close} />
      <StartupModal open={modal === "startup"} onClose={close} />
    </div>
  );
}
