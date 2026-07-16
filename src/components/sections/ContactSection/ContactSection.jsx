import { useState } from "react";
import LeftPanel from "./LeftPanel";
import RightPanel from "./RightPanel";
import { services } from "../../../data/services.js";

export default function ContactSection() {
  const [activeService, setActiveService] = useState(services[0]);

  return (
    <section className="bg-[#f4f0e8]">
      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-[1.15fr_1fr]">

        <LeftPanel activeService={activeService} />

        <RightPanel
          activeService={activeService}
          setActiveService={setActiveService}
        />

      </div>
    </section>
  );
}
